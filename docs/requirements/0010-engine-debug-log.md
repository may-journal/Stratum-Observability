# 0010 Debug Log

## Why

When I turn on debug mode for a tab, the console tells me why items were dropped or events were not sent.

## Measurement

debug lines shown only while the tab's debug flag is on

-

debug lines Stratum writes

## Requirements

1. Debug lines follow the flag
   1. GIVEN App developer has a tab with the debug flag off
   2. GIVEN the flag later on
      1. WHEN Stratum writes a debug line
         1. THEN the console shows the line
         2. THEN marked as Stratum
         3. THEN only while the flag is on
2. Blocked storage turns debug off
   1. GIVEN App developer has a page that blocks session storage
      1. WHEN Stratum checks for debug mode
         1. THEN debug mode is off
         2. THEN nothing fails
3. Own logger gets the lines
   1. GIVEN App developer passes a logger of their own to the service
   2. GIVEN the debug flag is off
      1. WHEN Stratum writes a debug line for that service
         1. THEN my logger receives the line
         2. THEN the console stays quiet
4. Throwing logger is contained
   1. GIVEN App developer passes a logger that throws
      1. WHEN Stratum hands a debug line to the failing logger
         1. THEN publishing carries on
         2. THEN nothing is thrown into my app
5. Rejecting logger is contained
   1. GIVEN App developer passes an async logger that rejects
      1. WHEN Stratum hands a debug line to the rejecting logger
         1. THEN publishing carries on
         2. THEN no rejection goes unhandled
6. Own logger gets every level
   1. GIVEN App developer passes a logger with one method per log level
      1. WHEN Stratum or a plugin logs a line at one level
         1. THEN my logger receives the line at that level
         2. THEN the other levels stay quiet
7. Console levels follow the flag
   1. GIVEN App developer passes no logger
      1. WHEN Stratum or a plugin logs a line at any of the five levels
         1. THEN the console shows the line at that level
         2. THEN marked as Stratum
         3. THEN only while the flag is on
