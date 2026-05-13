\# WishCraft ✨



WishCraft is a personalized greeting card web application that allows users to create beautiful customized greeting cards using templates, profile pictures, personalized text, and sharing functionality.



\---



\# 🚀 Features



\## 🔐 Authentication

\- Email \& Password Login

\- Google Authentication using Firebase

\- Guest Login using Firebase Anonymous Authentication



\## 🎨 Greeting Templates

\- Birthday Templates

\- Festival Templates

\- Premium Templates

\- Live Preview



\## ✨ Personalization

\- Upload custom profile image

\- Upload receiver image

\- Upload custom background image

\- Customize heading and message

\- Change:

&#x20; - Font Family

&#x20; - Font Size

&#x20; - Font Color



\## 📤 Sharing

\- Download greeting card as image

\- Native Share API support:

&#x20; - WhatsApp

&#x20; - Instagram

&#x20; - Email

&#x20; - Other Apps



\## 💎 Premium Features

\- Premium templates locked

\- Subscription popup simulation



\---



\# 🛠 Tech Stack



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



\# 🔑 Authentication Methods



\- Email Authentication

\- Google Authentication

\- Anonymous Guest Authentication



\---



\# 📂 Project Structure



```text

WishCraft/

│

├── frontend/

├── backend/

├── screenshots/

├── README.md

└── TECHNICAL\_APPROACH.md

```



\---



\# ⚙️ Setup Instructions



\## 1️⃣ Clone Repository



```bash

git clone https://github.com/Praneeth0812/WishCraft.git

```



\---



\## 2️⃣ Frontend Setup



```bash

cd frontend

npm install

npm run dev

```



Frontend runs on:



```text

http://localhost:5173

```



\---



\## 3️⃣ Backend Setup



```bash

cd backend

dotnet restore

dotnet run

```



Backend runs on:



```text

http://localhost:5241

```



\---



\# 🗄 Database Setup



Update SQL Server connection string inside:



```text

backend/appsettings.json

```



Then run migrations:



```bash

dotnet ef database update

```



\---



\# 🔥 Firebase Setup



Enable the following inside Firebase Authentication:



\- Google Authentication

\- Anonymous Authentication



Add Firebase configuration inside:



```text

frontend/src/firebase.js

```



\---



\# 🖼 Screenshots



\## Login Page

(Add Screenshot)



\## Home Page

(Add Screenshot)



\## Greeting Editor

(Add Screenshot)



\## Premium Popup

(Add Screenshot)



\---



\# 🌟 Future Improvements



\- Drag-and-drop customization

\- AI-generated greeting suggestions

\- Cloud image storage

\- Payment gateway integration

\- Mobile responsive optimization

\- Real-time collaborative editing



\---



\# 📹 Demo Flow



The demo video includes:



```text

Login

→ Complete Profile

→ Home Page

→ Premium Popup

→ Greeting Customization

→ Download

→ Share

```



\---



\# 👨‍💻 Developed By



Praneeth



\---



\# 📜 License



This project is developed for assignment/demo purposes.

