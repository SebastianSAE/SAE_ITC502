# Welcome to Sebastian's repository for Mobile Development (SAE_ITC502)👋
## Job Seeker App: Student Jobs

## 1. Project Description

**Student Jobs** is a mobile application designed to help university students find professional job opportunities that match their availability, qualifications, experience, and preferences. The application provides a platform where they can explore opportunities, filter job listings, save interesting positions, and manage their professional profiles.

This is an [Expo](https://expo.dev) project created with [`create-expo-app`](https://www.npmjs.com/package/create-expo-app),
developed using React Native and Expo, with Firebase providing user authentication and database services.

## 2. Get started

Before running the application, make sure the following tools are installed:

- [Node.js](https://nodejs.org/)
- [Git](https://git-scm.com/)
- [Visual Studio Code](https://code.visualstudio.com/) or another code editor.
- [Expo Go](https://expo.dev/go) on a compatible mobile device, or an Android emulator.

Now, to run this app you should:

1. Clon the repository

   ```bash
   git clone https://github.com/SebastianSAE/SAE_ITC502.git
   ```

2. Navigate to the project folder

   ```bash
   cd SAE_ITC502
   ```

3. Install dependencies

   ```bash
   npm install
   ```

4. Start the application

   ```bash
   npx expo start
   ```

The terminal will display a QR code and available options.

You can run the application using:

- **Expo Go:** Scan the QR code using the Expo Go application on your mobile device.
- **Android Emulator:** Open the project using an Android emulator.
- **iOS Simulator:** Run the application using an iOS simulator on macOS.

After select one of those options, the app must run smoothly

## 3. Main Features

The application includes the following functionalities:

- **User Authentication:** Register and log in using email and password.
- **Forgot Password:** Request a password reset email through Firebase Authentication.
- **Home Page:** Browse available job opportunities and discover recent listings.
- **Job Search:** Search for jobs using keywords related to job titles, companies, and locations.
- **Advanced Filters:** Filter opportunities by job category, employment type, salary, and location.
- **Job Details:** View additional information about each job listing.
- **Saved Jobs:** Save interesting opportunities and access them later.
- **User Profile:** Manage personal and professional information, including contact details and work rights.
- **Profile Images:** Select a profile picture and take a photo of a resume using the device's image picker and camera.
- **Company Logos:** Display company logos alongside job listings.
- **Navigation:** Move between the main application sections using a shared navigation structure.

## 4. Application Screens

The application contains the following main screens:


| Screen | Description |
|---|---|
| **Splash Screen** | Displays the application introduction before accessing the main interface.<br><br><p align="center"><img src="assets/images/splashscreen.jpeg" width="180" alt="Splash Screen"></p> |
| **Login Screen** | Allows existing users to access their accounts.<br><br><p align="center"><img src="assets/images/login.jpeg" width="180" alt="Login Screen"></p> |
| **Main Screen** | Displays available job opportunities and recent listings.<br><br><p align="center"><img src="assets/images/main.jpeg" width="180" alt="Main Screen"></p> |
| **Jobs Filter** | Allows users to select their preferred job search criteria.<br><br><p align="center"><img src="assets/images/searcher.jpeg" width="180" alt="Jobs Filter"></p> |
| **Search Results** | Displays job listings matching the selected search criteria and filters.<br><br><p align="center"><img src="assets/images/searchresults.jpeg" width="180" alt="Search Results"></p> |
| **Jobs Card** | Displays job information and allows users to apply through the company page.<br><br><p align="center"><img src="assets/images/jobcard.jpeg" width="180" alt="Job Card"></p> |
| **Saved Jobs** | Shows the opportunities saved by the user.<br><br><p align="center"><img src="assets/images/savedjobs.jpeg" width="180" alt="Saved Jobs"></p> |
| **Profile** | Allows users to manage their personal and professional information.<br><br><p align="center"><img src="assets/images/profile.jpeg" width="180" alt="Profile"></p> |
| **Terms of Service** | Displays the application's terms and conditions.<br><br><p align="center"><img src="assets/images/termsofservice.jpeg" width="180" alt="Terms of Service"></p> |


## 5. Project Structure

The project is organised into reusable components, navigation, screens, configuration, and shared design resources.

The main application files are located in the `src` directory.

- **Components:** Contains reusable UI elements used throughout the application.
- **Navigation:** Manages screen navigation and application routes.
- **Screens:** Contains the main pages and functionalities of the application.
- **Config:** Contains Firebase configuration and service initialisation, jobs data, and shared information.
- **Constants:** Defines shared styles, colours, fonts, and design elements.

The project also contains the application entry point (`App.tsx`), assets, and configuration files required by Expo.

## 6. Project Status

The first complete version of Student Jobs has been developed and tested.

The application includes its main screens, navigation, authentication, job listings, search and filtering functionality, saved jobs, and user profile management.

The project is ready for APK generation and further testing on Smarthphones. Finally, the list of technologies and dependencies used in this project can be found in the Wiki.

---

**Developed by:** Sebastian Mejia Suarez