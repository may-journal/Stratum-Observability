import { type BaseEventModel, BasePublisher } from '../../base';
import type { StratumSnapshot } from '../../types';
import { BEACON_CONTENT_TYPE, BEACON_PLUGIN_NAME } from './constants';

/**
 * Whether the runtime can queue a beacon, which the browser still sends after the page closes.
 */
function canQueueBeacon(): boolean {
  return typeof navigator !== 'undefined' && typeof navigator.sendBeacon === 'function';
}

/**
 * BeaconPublisher posts the snapshot of each published event to a collector URL as JSON.
 */
export class BeaconPublisher extends BasePublisher<string> {
  name = BEACON_PLUGIN_NAME;

  constructor(private readonly url: string) {
    super();
  }

  /**
   * Handle all event types generically, even those provided
   * by a separate plugin.
   */
  shouldPublishEvent(): boolean {
    return true;
  }

  /**
   * The collector receives the whole snapshot, the same data every other publisher sees.
   */
  getEventOutput(_event: BaseEventModel, snapshot: StratumSnapshot): string {
    return JSON.stringify(snapshot);
  }

  /**
   * Either way of sending is enough, so the publisher also runs in Node.
   */
  async isAvailable(): Promise<boolean> {
    return canQueueBeacon() || typeof fetch === 'function';
  }

  /**
   * Queues a beacon first and falls back to a keepalive request when the browser refuses it.
   * A failed request or an error status rejects, which the service reports as a failed publish.
   */
  async publish(content: string): Promise<void> {
    if (this.queueBeacon(content)) {
      return;
    }
    const request = { body: content, headers: { 'Content-Type': BEACON_CONTENT_TYPE }, method: 'POST' };
    const response = await fetch(this.url, { ...request, keepalive: true }).catch(() => {
      // Beacons and keepalive requests share one size quota, so a plain request gets one more try.
      return fetch(this.url, request);
    });
    if (!response.ok) {
      throw new Error(`Collector answered ${response.status}`);
    }
  }

  /**
   * Whether the browser took the beacon.
   * Some browsers throw where others refuse, and both mean the keepalive request must carry the event.
   */
  private queueBeacon(content: string): boolean {
    if (!canQueueBeacon()) {
      return false;
    }
    try {
      return navigator.sendBeacon(this.url, new Blob([content], { type: BEACON_CONTENT_TYPE }));
    } catch {
      return false;
    }
  }
}
