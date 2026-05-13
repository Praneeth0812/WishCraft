import { useState, useEffect } from "react"

import {
  useNavigate
} from "react-router-dom"

import API from "../services/api"

import "./CompleteProfile.css"

function CompleteProfile() {

  const navigate = useNavigate()

  const [googleUser, setGoogleUser] =
    useState(null)

  const [nickname, setNickname] =
    useState("")

  const [profileImage, setProfileImage] =
    useState("")

  // LOAD USER

  useEffect(() => {

    const storedUser =
      JSON.parse(
        localStorage.getItem(
          "googleUser"
        )
      )

    if (!storedUser) {

      navigate("/")

      return
    }

    setGoogleUser(storedUser)

    setProfileImage(
      storedUser.googlePhoto
    )

  }, [])

  // IMAGE

  const handleImage = (e) => {

    const file = e.target.files[0]

    if (!file) return

    setProfileImage(
      URL.createObjectURL(file)
    )
  }

  // CONTINUE

  const handleContinue =
    async () => {

    try {

      const payload = {

        name:nickname,

        email:googleUser.email,

        profileImageUrl:
        profileImage
      }

      const response =
        await API.post(

          "/Auth/google-register",

          payload
        )

      localStorage.setItem(

        "user",

        JSON.stringify(
          response.data.user
        )
      )

      localStorage.removeItem(
        "googleUser"
      )

      navigate("/home")

    } catch (error) {

      console.log(error)

      alert(
        "Failed to complete profile"
      )
    }
  }

  // LOADING

  if (!googleUser) {

    return null
  }

  return (

    <div className="completePage">

      <div className="completeCard">

        <h1>
          Complete Your Profile ✨
        </h1>

        <p>
          Personalize your WishCraft account
        </p>

        <div className="imagePreview">

          <img
            src={profileImage}
            alt=""
          />

        </div>

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <input
          type="text"
          placeholder="Enter Nickname"
          value={nickname}
          onChange={(e)=>
            setNickname(e.target.value)
          }
        />

        <button
          onClick={handleContinue}
        >
          Continue
        </button>

      </div>

    </div>
  )
}

export default CompleteProfile