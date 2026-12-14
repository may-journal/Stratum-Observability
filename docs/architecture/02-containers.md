# Containers

Up: [System context](01-system-context.md). Down: [Components](03-components.md).

```mermaid
C4Container
    title Stratum Observability

    Person(developer, "1 App developer")

    System_Boundary(stratum, "2 Stratum Observability") {
        Container(library, "3 Stratum packages", "TypeScript", "src and packages")
    }

    System_Ext(hostApp, "4 Host web app", "Bundles the ESM or CJS build of each package")
    System_Ext(newRelic, "5 New Relic browser agent")
    System_Ext(console, "6 Browser console")
    System_Ext(browserState, "7 Browser globals", "globalThis and sessionStorage")
    System_Ext(registry, "8 npm registry")

    Rel(developer, hostApp, "A")
    Rel(hostApp, library, "B")
    Rel(library, newRelic, "C")
    Rel(library, console, "D")
    Rel(library, browserState, "E")
    Rel(hostApp, registry, "F")

    UpdateElementStyle(developer, $bgColor="#334155", $borderColor="#1e293b", $fontColor="#ffffff")
    UpdateElementStyle(library, $bgColor="#0f766e", $borderColor="#115e59", $fontColor="#ffffff")
    UpdateElementStyle(hostApp, $bgColor="#64748b", $borderColor="#475569", $fontColor="#ffffff")
    UpdateElementStyle(newRelic, $bgColor="#64748b", $borderColor="#475569", $fontColor="#ffffff")
    UpdateElementStyle(console, $bgColor="#64748b", $borderColor="#475569", $fontColor="#ffffff")
    UpdateElementStyle(browserState, $bgColor="#64748b", $borderColor="#475569", $fontColor="#ffffff")
    UpdateElementStyle(registry, $bgColor="#64748b", $borderColor="#475569", $fontColor="#ffffff")
```

```mermaid
C4Container
    title Legend

    Person(p, "Person", "Human or agent actor")
    System_Boundary(b, "System boundary") {
        Container(c, "Container", "Tech", "Runnable or deployable unit")
    }
    System_Ext(e, "External", "Outside our boundary")

    UpdateElementStyle(p, $bgColor="#334155", $borderColor="#1e293b", $fontColor="#ffffff")
    UpdateElementStyle(c, $bgColor="#0f766e", $borderColor="#115e59", $fontColor="#ffffff")
    UpdateElementStyle(e, $bgColor="#64748b", $borderColor="#475569", $fontColor="#ffffff")
```

Numbers on nodes and letters on arrows match the callout table. Stratum ships the core package and one package per plugin, and runs inside the host app.

| #   | Description                                                                                                                                 | Why                                                      |
| --- | ------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------- |
| 1   | Same actor as the system context.                                                                                                           | Adds the library to an app; never runs it alone.         |
| 2   | Same system as the system context.                                                                                                          | Everything inside it ships from this repo.               |
| 3   | The core package, built from `src`, and one package per plugin under `packages`. Rollup builds each into its own `dist/esm` and `dist/cjs`. | Each package runs in-process in the host app.            |
| 4   | Same host app as the system context. It bundles the built packages it installs.                                                             | Stratum has no runtime of its own.                       |
| 5   | Present only when the page loads the agent script; publishers check for it before each event.                                               | A missing agent skips the publisher instead of throwing. |
| 6   | Present in every browser and in the Node test environment.                                                                                  | Always-available fallback destination.                   |
| 7   | Shared by every Stratum instance and every script on the page.                                                                              | Cross-bundle listeners and plugins need a common home.   |
| 8   | Serves the scoped `stratum-observability` package and one `stratum-plugin` package per plugin.                                              | Separate packages keep unused plugins out of the app.    |
| A   | Imports the service and the chosen plugins.                                                                                                 | Setup is code, not configuration.                        |
| B   | The app calls the package's service and catalogs in-process.                                                                                | The call never leaves the page.                          |
| C   | The package calls the agent's interaction API.                                                                                              | The call crosses from app code to the vendor script.     |
| D   | The package writes events and debug lines.                                                                                                  | Local visibility without a vendor.                       |
| E   | The package keeps listeners, global plugins, the session ID, and the debug flag.                                                            | State that must outlive one service instance.            |
| F   | The app's package manager fetches the published build.                                                                                      | Versioned releases.                                      |
