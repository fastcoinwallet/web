# Fast Wallet DAO Web Interface

This project was bootstrapped with
[Create React App](https://github.com/facebook/create-react-app).

Fast Wallet's OSS 2nd generation Web application. (Under Development)

## Table Of Contents

- [Helpful Docs](#helpful-docs)
- [Resources](#resources)
- [Requirements](#requirements)
- [Debugging](#debugging)
- [Quick Start](#quick-start)
- [Commands](#commands)
- [Developer Onboarding](#developer-onboarding)
- [Releases](#releases)
- [MixPanel](#mixpanel)
        
## Helpful Docs

- [Architecture](docs/architecture.md)
- [File Structure](docs/file-structure.md)
- [Folder Structure](docs/folder-structure.md)
- [Globally Shared Code](docs/globally-shared-code.md)
- [State Management](docs/state-management.md)
- [Styles](docs/styles.md)
- [Testing](docs/testing.md)
- [Conventional Commits](https://www.conventionalcommits.org/en/v1.0.0/)


## Requirements

- [Node.js](https://nodejs.org/). Use a node version manager like `nvm` or check `.nvmrc` for the version.
- [OpenJDK](https://openjdk.java.net/install/). Required for [openapi-generator-cli](https://openapi-generator.tech/docs/installation/) to generate API clients from OpenAPI specs.

## Debugging

- [Rerenders](docs/rerenders.md)

## Quick Start

If you are using Linux and macOS it works out of the box following these steps:

1. Clone the repo

    > On Windows, _[Windows Subsystem for Linux](https://learn.microsoft.com/en-us/windows/wsl/)_ (WSL) is required. Make sure to store your clone of the repo on the WSL filesystem in order to avoid issues with line endings.
    >
    > Please do not ask our Engineering team for further help with WSL.

2. Make sure you are using the right Node.js version. This can optionally be done using a version manager like `nvm`:

    ```sh
    nvm use
    ```

3. Install [OpenJDK](https://openjdk.java.net/install/).

    >  On MacOS via homebrew `brew install java` should do the trick
    >  if you have [installed](https://openapi-generator.tech/docs/installation/) `brew install openapi-generator`, it should be installed automatically. 
    > Follow the commands to symlink the PATH for JDK & java
    > To verify a proper install and link check on the `java -version` and it should have openJDK versions displayed alongside java version.

4. Install Dependencies:

    ```sh
    yarn
    ```

    > This is short for `yarn install` ; be sure to use `yarn install --immutable` instead if you're setting up a CI pipeline or trying to duplicate a historical build.
5. Build Packages:

    ```sh
    yarn build:packages
    ```

6. Other recommended configurations:

    To use the `.git-blame-ignore-revs` file to ignore specific commits, update the project's git configuration by running:

    ```sh
    git config --local blame.ignoreRevsFile .git-blame-ignore-revs
    ```

### Commands

To run the app in the development mode:

```sh
yarn dev
```

> It opens [http://localhost:3000](http://localhost:3000) to view it in the browser and the page will reload if you make edits.
>
> You will also see any lint errors in the console.  

<br/>

To launch the test runner in interactive watch mode:

```sh
yarn test
```

> See the section about [running tests](https://facebook.github.io/create-react-app/docs/running-tests) for more information.
>
> It also creates an HTML page you can interact with at the root level of the project in `/coverage`.

<br/>

To build the app for production in the `/build` folder at the root level of the project:

```sh
MODE=production yarn build:web
```

> It correctly bundles React in production mode and optimizes the build for the best performance.
>
> The build is minified and the filenames include the hashes.
>
> Your app is ready to be deployed!
>
> See the section about [deployment](https://facebook.github.io/create-react-app/docs/deployment) for more information.

## Releases

The command `yarn release` helps to automate the release process.

Run the command and follow the prompts.

## MixPanel

MixPanel is used for non-private deployments of the interface.

We have a test MixPanel environment for developing and testing. To use this, update the `.env` file to include:

```sh
VITE_MIXPANEL_TOKEN=dev-project-id
VITE_FEATURE_MIXPANEL=true
```

The MixPanel project UI will now show events from your local session.

## Add Local Environment Variables

Vite supports local environment variable files that are automatically excluded from Git. You can create these files following the patterns described in the [Vite documentation](https://vitejs.dev/guide/env-and-mode#env-files).

Examples of supported file names:
- `.env.local` (loaded in all environments)
- `.env.development.local` (loaded only in development)
- `.env.production.local` (loaded only in production)
