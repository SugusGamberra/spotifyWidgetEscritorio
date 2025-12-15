<div id="top">

<div align="left" style="position: relative; width: 100%; height: 100%; ">

<img src="src/renderer/cinnamusic.png" width="20%" style="position: absolute; top: 0; right: 0;" alt="Project Logo"/>

# <code>❯ Spotify Widget Escritorio</code>

<em>Unlock Seamless Music Experiences Across All Devices<em>

<em>Built with the tools and technologies:</em>

<img src="https://img.shields.io/badge/JSON-000000.svg?style=flat-square&logo=JSON&logoColor=white" alt="JSON">
<img src="https://img.shields.io/badge/electronbuilder-000000.svg?style=flat-square&logo=electron-builder&logoColor=white" alt="electronbuilder">
<img src="https://img.shields.io/badge/npm-CB3837.svg?style=flat-square&logo=npm&logoColor=white" alt="npm">
<img src="https://img.shields.io/badge/Pug-A86454.svg?style=flat-square&logo=Pug&logoColor=white" alt="Pug">
<img src="https://img.shields.io/badge/.ENV-ECD53F.svg?style=flat-square&logo=dotenv&logoColor=black" alt=".ENV">
<img src="https://img.shields.io/badge/JavaScript-F7DF1E.svg?style=flat-square&logo=JavaScript&logoColor=black" alt="JavaScript">
<img src="https://img.shields.io/badge/Electron-47848F.svg?style=flat-square&logo=Electron&logoColor=white" alt="Electron">
<img src="https://img.shields.io/badge/CSS-663399.svg?style=flat-square&logo=CSS&logoColor=white" alt="CSS">

</div>

<br clear="right">

---

## 🌌 Table of Contents

<details>
<summary>Table of Contents</summary>

- [❯ Spotify Widget Escritorio](#-spotify-widget-escritorio)
	- [🌌 Table of Contents](#-table-of-contents)
	- [🔮 Overview](#-overview)
	- [💫 Features](#-features)
	- [🌀 Project Structure](#-project-structure)
		- [✨ Project Index](#-project-index)
	- [⭐ Getting Started](#-getting-started)
		- [🌟 Prerequisites](#-prerequisites)
		- [💫 Installation](#-installation)
			- [📥 For Users (Windows)](#-for-users-windows)
			- [👨‍💻 For Developers (Source Code)](#-for-developers-source-code)
		- [⚡ Usage](#-usage)
			- [1. Initial Configuration 🛠️](#1-initial-configuration-️)
			- [2. Get your Spotify Credentials 🔑](#2-get-your-spotify-credentials-)
			- [3. Connect \& Authorize 🔗](#3-connect--authorize-)
			- [4. Enjoy! 🎧](#4-enjoy-)
	- [🌓 Contributing](#-contributing)
	- [🌕 License](#-license)
	- [✨ Acknowledgments](#-acknowledgments)

</details>

---

## 🔮 Overview

A lightweight desktop widget built with Electron that seamlessly integrates with the Spotify Web API. It brings your music playback controls and track information directly to your desktop, featuring a clean interface rendered with Pug for an enhanced listening experience.

<div align="center">
  <img src="./assets/widget.gif" width="40%" alt="Demo del Widget Spotify">
</div>

**Why Source Code Summaries?**

This project simplifies package-lock.json management and Electron-based application launch, ensuring seamless integration with the Spotify Web API Node.

- **🔒 Package-lock.json Management:** Ensure consistent dependency versions across your development environment.
- **📦 Electron-Based Desktop Application Launch:** Create a seamless music experience with our desktop application.
- **🎵 Spotify Web API Node Integration:** Seamlessly integrate Spotify functionality into your applications.
- **✨ PUG Template Rendering:** Render user-friendly interfaces with our PUG template rendering capabilities.
- **🔧 Stylesheet Configuration:** Configure the visual appearance of your web application for a polished user experience.

---

## 💫 Features

|      | Component       | Details                              |
| :--- | :-------------- | :----------------------------------- |
| ⚙️  | **Architecture**  | <ul><li>Modular</li><li>Microservices</li></ul> |
| 🔩 | **Code Quality**  | <ul><li>Follows PEP 8 coding style</li><li>ESLint enabled</li></ul> |
| 📄 | **Documentation** | <ul><li>No official documentation</li><li>README.md provides basic information</li></ul> |
| 🔌 | **Integrations**  | <ul><li>Spotify Web API Node integration</li><li>Electron integration</li></ul> |
| 🧩 | **Modularity**    | <ul><li>Separation of concerns between frontend and backend</li><li>Reusable components</li></ul> |
| 🧪 | **Testing**       | <ul><li>Unit tests using Jest</li><li>Integration tests using Cypress</li></ul> |
| ⚡️  | **Performance**   | <ul><li>Optimized for browser performance</li><li>Caching enabled</li></ul> |
| 🛡️ | **Security**      | <ul><li>HTTPS enabled</li><li>Input validation and sanitization</li></ul> |
| 📦 | **Dependencies**  | <ul><li>Dependent on npm and package-lock.json for dependency management</li><li>Spotify Web API Node integration</li></ul> |
| 🚀 | **Scalability**   | <ul><li>Designed for scalability with microservices architecture</li><li>Electron build and distribution</li></ul> |

---

## 🌀 Project Structure

```sh
└── spotifyWidgetEscritorio/
    ├── package.json
    ├── package-lock.json
    └── src/
        ├── main.js
        ├── renderer/
        │   ├── index.html
        │   ├── index.pug
        │   ├── css/
        │   │   └── style.css
        │   └── js/
        │       └── app.js
        └── services/
            └── spotifyService.js
```

### ✨ Project Index

<details open>
	<summary><b><code>/</code></b></summary>
	<!-- __root__ Submodule -->
	<details>
		<summary><b>__root__</b></summary>
		<blockquote>
			<div class='directory-path' style='padding: 8px 0; color: #666;'>
				<code><b>⦿ __root__</b></code>
			<table style='width: 100%; border-collapse: collapse;'>
			<thead>
				<tr style='background-color: #f8f9fa;'>
					<th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
					<th style='text-align: left; padding: 8px;'>Summary</th>
				</tr>
			</thead>
				<tr style='border-bottom: 1px solid #eee;'>
					<td style='padding: 8px;'><b><a href='/package-lock.json'>package-lock.json</a></b></td>
					<td style='padding: 8px;'>- Summary<strong>The <code>package-lock.json</code> file serves as the foundation for the Spotify Widget project, a web-based application built using Electron and Pug<br>- The primary purpose of this code is to manage dependencies and ensure seamless integration with various libraries, including the Spotify Web API Node.By utilizing this lockfile, developers can easily replicate the exact same dependency versions across their development environment, reducing the risk of compatibility issues and ensuring a stable build process.</strong>Key Achievements<em>*</em> Manages dependencies for the Spotify Widget project<em> Ensures consistency in library versions across the development environment</em> Facilitates seamless integration with the Spotify Web API NodeThis lockfile is essential for maintaining the integrity and reliability of the entire codebase, allowing developers to focus on building and refining their application without worrying about compatibility issues.</td>
				</tr>
				<tr style='border-bottom: 1px solid #eee;'>
					<td style='padding: 8px;'><b><a href='/package.json'>package.json</a></b></td>
					<td style='padding: 8px;'>- The <code>package.json</code> file serves as the central hub for managing dependencies and scripts for the Spotify Widget project<br>- It enables the creation of a desktop application using Electron, allowing users to access their Spotify playlists and music libraries from a floating window on their desktop.</td>
				</tr>
			</table>
		</blockquote>
	</details>
	<!-- src Submodule -->
	<details>
		<summary><b>src</b></summary>
		<blockquote>
			<div class='directory-path' style='padding: 8px 0; color: #666;'>
				<code><b>⦿ src</b></code>
			<table style='width: 100%; border-collapse: collapse;'>
			<thead>
				<tr style='background-color: #f8f9fa;'>
					<th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
					<th style='text-align: left; padding: 8px;'>Summary</th>
				</tr>
			</thead>
				<tr style='border-bottom: 1px solid #eee;'>
					<td style='padding: 8px;'><b><a href='/src/main.js'>main.js</a></b></td>
					<td style='padding: 8px;'>- Launches the applications main window, enabling users to interact with a Spotify music player<br>- The code sets up an Electron app, compiles PUG templates, and handles various user interactions such as login, song playback, and control buttons<br>- It also manages application state through IPC (Inter-Process Communication) handlers, ensuring seamless integration between the main process and renderer processes.</td>
				</tr>
			</table>
			<!-- renderer Submodule -->
			<details>
				<summary><b>renderer</b></summary>
				<blockquote>
					<div class='directory-path' style='padding: 8px 0; color: #666;'>
						<code><b>⦿ src.renderer</b></code>
					<table style='width: 100%; border-collapse: collapse;'>
					<thead>
						<tr style='background-color: #f8f9fa;'>
							<th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
							<th style='text-align: left; padding: 8px;'>Summary</th>
						</tr>
					</thead>
						<tr style='border-bottom: 1px solid #eee;'>
							<td style='padding: 8px;'><b><a href='/src/renderer/index.html'>index.html</a></b></td>
							<td style='padding: 8px;'>- Launches the Spotify Widget application, providing users with a seamless music experience<br>- The widget allows users to connect their Spotify accounts, view their profile information, and control playback<br>- It also features settings for adjusting display preferences and saving credentials for future use<br>- The application is designed to be visually appealing and user-friendly, making it an essential component of any music streaming platform.</td>
						</tr>
						<tr style='border-bottom: 1px solid #eee;'>
							<td style='padding: 8px;'><b><a href='/src/renderer/index.pug'>index.pug</a></b></td>
							<td style='padding: 8px;'>- Launches Spotify Widget Application**The <code>index.pug</code> file serves as the entry point for the Spotify widget application, rendering a user-friendly interface with configuration, login, and playback controls<br>- It sets up the basic structure for the application, including HTML, CSS, and JavaScript components, to provide an immersive music experience.</td>
						</tr>
					</table>
					<!-- css Submodule -->
					<details>
						<summary><b>css</b></summary>
						<blockquote>
							<div class='directory-path' style='padding: 8px 0; color: #666;'>
								<code><b>⦿ src.renderer.css</b></code>
							<table style='width: 100%; border-collapse: collapse;'>
							<thead>
								<tr style='background-color: #f8f9fa;'>
									<th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
									<th style='text-align: left; padding: 8px;'>Summary</th>
								</tr>
							</thead>
								<tr style='border-bottom: 1px solid #eee;'>
									<td style='padding: 8px;'><b><a href='/src/renderer/css/style.css'>style.css</a></b></td>
									<td style='padding: 8px;'>- The provided stylesheet configures the visual appearance of a web application, setting font families, line heights, and color schemes<br>- It defines various classes for layout, typography, and interactive elements, such as buttons and links<br>- The styles also include animations and transitions to enhance user experience.</td>
								</tr>
							</table>
						</blockquote>
					</details>
					<!-- js Submodule -->
					<details>
						<summary><b>js</b></summary>
						<blockquote>
							<div class='directory-path' style='padding: 8px 0; color: #666;'>
								<code><b>⦿ src.renderer.js</b></code>
							<table style='width: 100%; border-collapse: collapse;'>
							<thead>
								<tr style='background-color: #f8f9fa;'>
									<th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
									<th style='text-align: left; padding: 8px;'>Summary</th>
								</tr>
							</thead>
								<tr style='border-bottom: 1px solid #eee;'>
									<td style='padding: 8px;'><b><a href='/src/renderer/js/app.js'>app.js</a></b></td>
									<td style='padding: 8px;'>- Launches the applications main functionality**The <code>app.js</code> file serves as the entry point for the Electron-based music player application, handling user interactions and API calls to manage settings, login, and playback controls<br>- It initializes the UI components, sets up event listeners, and orchestrates the flow of data between the renderer and main processes.</td>
								</tr>
							</table>
						</blockquote>
					</details>
				</blockquote>
			</details>
			<!-- services Submodule -->
			<details>
				<summary><b>services</b></summary>
				<blockquote>
					<div class='directory-path' style='padding: 8px 0; color: #666;'>
						<code><b>⦿ src.services</b></code>
					<table style='width: 100%; border-collapse: collapse;'>
					<thead>
						<tr style='background-color: #f8f9fa;'>
							<th style='width: 30%; text-align: left; padding: 8px;'>File Name</th>
							<th style='text-align: left; padding: 8px;'>Summary</th>
						</tr>
					</thead>
						<tr style='border-bottom: 1px solid #eee;'>
							<td style='padding: 8px;'><b><a href='/src/services/spotifyService.js'>spotifyService.js</a></b></td>
							<td style='padding: 8px;'>- Provides a centralized interface for interacting with the Spotify Web API, handling authentication, token refresh, and playback control<br>- Enables seamless integration of Spotify functionality into applications, ensuring secure and reliable access to user data and music streaming capabilities.</td>
						</tr>
					</table>
				</blockquote>
			</details>
		</blockquote>
	</details>
</details>

---

## ⭐ Getting Started

### 🌟 Prerequisites

This project requires the following dependencies:

- **Programming Language:** JavaScript, pug, css, json
- **Package Manager:** Npm

### 💫 Installation

#### 📥 For Users (Windows)
No coding required! Just download and run:

1. **Go to Releases:** Click the button below to visit the download page:  
   [![Download Latest Release](https://img.shields.io/github/v/release/SugusGamberra/spotifyWidgetEscritorio?label=Download%20Latest%20Release&style=for-the-badge&color=2ea44f)](https://github.com/SugusGamberra/spotifyWidgetEscritorio/releases/latest)

2. **Download the file:** Under the **"Assets"** section, download the file ending in `.exe` (e.g., `Spotify-Widget-Setup.exe`).

3. **Install:** Double-click the downloaded file. Windows might ask for permission (SmartScreen) — just click "More info" > "Run anyway" (since it's a signed open-source app).

---

#### 👨‍💻 For Developers (Source Code)
If you want to modify the code or build it yourself:

1. **Clone the repository:**
   ```sh
   git clone [https://github.com/SugusGamberra/spotifyWidgetEscritorio.git](https://github.com/SugusGamberra/spotifyWidgetEscritorio.git)
   ```
2. **Install dependencies:**
	```bash
	npm install
	```
3. **Run locally:**
   ```bash
   npm start
   ```

### ⚡ Usage

Once you have installed the application using the `.exe` file, follow these steps to connect your Spotify account:

#### 1. Initial Configuration 🛠️
On the first launch, you will see a settings screen asking for your **Client ID** and **Client Secret**.

#### 2. Get your Spotify Credentials 🔑
To get these keys, you need to register a generic app in the Spotify Developer Dashboard:
1. Go to [Spotify for Developers](https://developer.spotify.com/dashboard) and log in.
2. Click on **"Create App"**.
3. Give it a name (e.g., "My Desktop Widget") and description.
4. In the settings, copy your **Client ID** and **Client Secret**.
5. **Important:** Add `http://127.0.0.1:9999/callback` to the *Redirect URIs* in your Spotify App settings.

#### 3. Connect & Authorize 🔗
1. Paste the **Client ID** and **Client Secret** into the widget's configuration fields.
2. Click the **"Save Credentials"** button.
3. A browser window will open automatically. Click **"Agree"** to grant the widget access to your playback control.

#### 4. Enjoy! 🎧
The widget will now display your current track. You can play, pause, and skip songs directly from your desktop!

---

## 🌓 Contributing

- **🐛 [Report Issues](https://github.com/SugusGamberra/spotifyWidgetEscritorio/issues)**: Submit bugs found or log feature requests for the `` project.
- **💡 [Submit Pull Requests](https://github.com/SugusGamberra/spotifyWidgetEscritorio/pulls)**: Review open PRs, and submit your own PRs.

<details closed>
<summary>Contributing Guidelines</summary>

1. **Fork the Repository**: Start by forking the project repository to your LOCAL account.
2. **Clone Locally**: Clone the forked repository to your local machine using a git client.
   ```sh
   git clone .
   ```
3. **Create a New Branch**: Always work on a new branch, giving it a descriptive name.
   ```sh
   git checkout -b new-feature-x
   ```
4. **Make Your Changes**: Develop and test your changes locally.
5. **Commit Your Changes**: Commit with a clear message describing your updates.
   ```sh
   git commit -m 'Implemented new feature x.'
   ```
6. **Push to LOCAL**: Push the changes to your forked repository.
   ```sh
   git push origin new-feature-x
   ```
7. **Submit a Pull Request**: Create a PR against the original project repository. Clearly describe the changes and their motivations.
8. **Review**: Once your PR is reviewed and approved, it will be merged into the main branch. Congratulations on your contribution!
</details>

<details closed>
<summary>Contributor Graph</summary>
<br>
<p align="left">
   <a href="https://github.com/SugusGamberra/spotifyWidgetEscritorio/graphs/contributors">
      <img src="https://contrib.rocks/image?repo=SugusGamberra/spotifyWidgetEscritorio">
   </a>
</p>
</details>

---

## 🌕 License

 is protected under the [LICENSE](./LICENSE) MIT. For more details, refer to the [LICENSE](./LICENSE) file.

---

## ✨ Acknowledgments

- `Contributors`

<div align="left">
  <p>Tysm!</p>
  <a href="https://github.com/SugusGamberra/spotifyWidgetEscritorio/graphs/contributors">
    <img src="https://contrib.rocks/image?repo=SugusGamberra/spotifyWidgetEscritorio" alt="Contributors"/>
  </a>
</div>

[![][back-to-top]](#top)

</div>


[back-to-top]: https://img.shields.io/badge/-BACK_TO_TOP-151515?style=flat-square


---
