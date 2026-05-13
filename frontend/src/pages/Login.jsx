import { useState } from "react"

import {
  FcGoogle
} from "react-icons/fc"

import {
  useNavigate
} from "react-router-dom"

import API from "../services/api"

import {
  signInWithPopup,
  signInAnonymously
} from "firebase/auth"

import {
  auth,
  provider
} from "../firebase"

import "./Login.css"

function Login() {

  const navigate = useNavigate()

  const [formData, setFormData] =
    useState({

      email: "",
      password: ""
    })

  const [loading, setLoading] =
    useState(false)

  const handleChange = (e) => {

    setFormData({

      ...formData,

      [e.target.name]:
      e.target.value
    })
  }

  // EMAIL LOGIN

  const handleLogin = async () => {

    try {

      setLoading(true)

      const response =
        await API.post(

          "/Auth/login",

          formData
        )

      localStorage.setItem(

        "user",

        JSON.stringify(
          response.data.user
        )
      )

      alert(
        response.data.message
      )

      navigate("/home")

    } catch (error) {

      if (error.response) {

        alert(
          error.response.data
        )

      } else {

        alert(
          "Something went wrong"
        )
      }

    } finally {

      setLoading(false)
    }
  }

  // GOOGLE LOGIN

  const handleGoogleLogin =
    async () => {

    try {

      const result =
        await signInWithPopup(
          auth,
          provider
        )

      const googleUser = {

        email:
        result.user.email,

        googlePhoto:
        result.user.photoURL,

        isGoogleUser:true
      }

      localStorage.setItem(

        "googleUser",

        JSON.stringify(
          googleUser
        )
      )

      navigate(
        "/complete-profile"
      )

    } catch (error) {

      console.log(error)

      alert(
        "Google Login Failed"
      )
    }
  }

  // GUEST LOGIN

  const handleGuest = async () => {

    try {

      await signInAnonymously(auth)

      localStorage.setItem(

        "user",

        JSON.stringify({

          name:"Guest User",

          isGuest:true
        })
      )

      navigate("/home")

    } catch (error) {

      console.log(error)

      alert(
        "Guest Login Failed"
      )
    }
  }

  return (

    <div className="loginPage">

      <div className="loginCard">

        <h1>
          Welcome to WishCraft ✨
        </h1>

        <p>
          Create beautiful personalized greetings
        </p>

        {/* GOOGLE */}

        <button
          onClick={handleGoogleLogin}
          className="googleBtn"
        >

          <FcGoogle size={24} />

          Continue with Google

        </button>

        {/* EMAIL */}

        <input
          type="email"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
        />

        <button
          onClick={handleLogin}
          disabled={loading}
          className="loginBtn"
        >

          {loading
            ? "Logging In..."
            : "Login"}

        </button>

        <button
          onClick={() =>
            navigate("/signup")
          }
          className="signupBtn"
        >
          Create Account
        </button>

        {/* GUEST */}

        <button
          onClick={handleGuest}
          className="guestBtn"
        >
          Continue as Guest
        </button>

      </div>

    </div>
  )
}

export default Login