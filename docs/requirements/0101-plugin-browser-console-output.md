# 0101 Browser Console Output

## Why

With the console plugin package installed, I see every event in the browser's developer tools without any vendor account.

## Measurement

events logged as one console line

-

events published with the console plugin

## Requirements

1. Console shows one line per event
   1. GIVEN App developer has installed the console plugin package
   2. GIVEN a catalog
      1. WHEN I publish a key
         1. THEN the console shows one line naming the plugin
         2. THEN with the event's type
         3. THEN ID
         4. THEN key
