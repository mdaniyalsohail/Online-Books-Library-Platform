# Online Books Library Platform

A digital library platform built with C# and ASP.NET Core MVC, replacing manual/physical catalog management with an online system.

## Features
- User authentication and accounts
- Searchable book catalog
- Reading-progress tracking
- Wishlists

## Tech Stack
- **Language:** C#
- **Framework:** ASP.NET Core MVC
- **Database:** Microsoft SQL Server
- **Also included:** WinForms companion module

## Setup
1. All project files should be inside the `Book Store` folder (excluding `Book Store Solution.sln`, which stays at the root).
2. Delete the `obj`, `bin/Debug/net8.0`, and `bin` folders if present — not needed for setup.
3. Open `Book Store Solution.sln` to run the project.
4. Restore `LibraryDB.bak` using SQL Server Management Studio, connected to `(localdb)\MSSQLLocalDB`.

## Documentation
Includes a full project lifecycle report covering system design, flowcharts, data persistence, and structured test sheets for input validation and error handling.
