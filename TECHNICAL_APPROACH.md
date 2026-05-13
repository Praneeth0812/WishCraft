\# WishCraft Technical Approach Document ✨



\---



\# 1. Project Objective



The objective of WishCraft is to create a personalized greeting card web application where users can generate customized greetings using templates, profile images, personalized text, and sharing functionality.



The application allows users to:

\- Authenticate using Email, Google, or Guest login

\- Customize greeting templates

\- Upload images

\- Personalize text styles

\- Download and share generated greeting cards



\---



\# 2. Problem Solving Approach



\## 2.1 Greeting Card Generation



The greeting card preview is built using layered HTML and CSS elements positioned over a selected background image.



The greeting consists of:

\- Background template image

\- User profile image

\- Receiver image

\- Personalized heading

\- Custom message text



Each element is dynamically updated using React state management.



\---



\## 2.2 Image Overlay Logic



The application overlays multiple components on top of a background image using absolute positioning.



The following layers are merged:

\- Background image

\- Text layers

\- Profile image

\- Receiver image



To generate the final downloadable/shareable greeting image, the `html2canvas` library is used.



Example:



```js

html2canvas(previewRef.current, {

&#x20; scale: 3,

&#x20; useCORS: true

})

```



This converts the greeting card DOM into a high-quality canvas image.



\---



\# 3. Authentication Flow



The application supports three authentication methods.



\## 3.1 Email Authentication

Implemented using:

\- ASP.NET Core Web API

\- MSSQL Database

\- BCrypt password hashing



Features:

\- User Registration

\- Login Validation

\- Profile Image Upload



\---



\## 3.2 Google Authentication



Google Authentication is implemented using Firebase Authentication.



Flow:

1\. User clicks “Continue with Google”

2\. Firebase popup opens

3\. User selects Google account

4\. User is redirected to Complete Profile page

5\. User uploads profile picture and enters nickname

6\. User details are stored in MSSQL database



\---



\## 3.3 Guest Authentication



Firebase Anonymous Authentication is used for Guest Login.



Guest users can:

\- Access templates

\- Customize greetings

\- Share greeting cards



\---



\# 4. Tech Stack



\## Frontend

\- React.js

\- Vite

\- CSS3

\- html2canvas

\- Firebase Authentication



\## Backend

\- ASP.NET Core Web API

\- Entity Framework Core



\## Database

\- Microsoft SQL Server



\---



\# 5. Database Design



The application uses MSSQL for storing user data.



\## User Table Fields



| Field | Description |

|---|---|

| Id | Primary Key |

| Name | User Name |

| Email | User Email |

| PasswordHash | Encrypted Password |

| ProfileImageUrl | User Profile Image |

| IsPremium | Premium Status |

| AuthProvider | Email / Google |

| CreatedAt | Account Creation Date |



\---



\# 6. Challenges Faced



\## 6.1 High-Quality Image Export



\### Problem

The generated greeting image initially appeared blurry during sharing.



\### Solution

Used:

```js

scale: 3

```



inside html2canvas to generate high-resolution images.



\---



\## 6.2 Google Authentication Integration



\### Problem

Users needed additional profile setup after Google authentication.



\### Solution

Implemented a dedicated “Complete Profile” page where users:

\- Upload custom profile picture

\- Enter nickname



before entering the application.



\---



\## 6.3 UI Alignment and Responsiveness



\### Problem

Maintaining landscape greeting proportions while keeping the editor aligned was challenging.



\### Solution

Used:

\- Flexbox layouts

\- Absolute positioning

\- Controlled spacing

\- Responsive container sizing



\---



\# 7. Premium Template Handling



Premium templates are visually differentiated using:

\- PREMIUM badge

\- Subscription popup



When a premium template is clicked, users receive an upsell message.



\---



\# 8. Sharing Functionality



The application uses:

\- html2canvas

\- Native Share API



to allow sharing through:

\- WhatsApp

\- Instagram

\- Email

\- Other supported applications



\---



\# 9. Future Improvements



Future enhancements planned for WishCraft include:



\- Drag-and-drop element positioning

\- AI-generated greeting suggestions

\- Cloud image storage

\- Payment gateway integration

\- Real-time collaboration

\- Mobile responsive optimization

\- Advanced premium subscription system



\---



\# 10. Conclusion



WishCraft successfully fulfills all assignment requirements including:

\- Multi-method authentication

\- Personalized greeting creation

\- Live preview functionality

\- High-quality image generation

\- Social sharing

\- Premium content flow



The project demonstrates full-stack web development using React, ASP.NET Core Web API, Firebase Authentication, and MSSQL.

