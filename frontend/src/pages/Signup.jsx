import { useState } from "react"
import { useNavigate } from "react-router-dom"
import API from "../services/api"
import "./Signup.css"

function Signup() {

  const navigate = useNavigate()

  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: ""
  })

  const [profileImage, setProfileImage] =
    useState(null)

  const handleChange = (e) => {

    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }

  const handleImage = (e) => {

    setProfileImage(e.target.files[0])
  }

  const handleSignup = async () => {

    try {

      const data = new FormData()

      data.append("name", formData.name)
      data.append("email", formData.email)
      data.append("password", formData.password)

      if (profileImage) {
        data.append("profileImage", profileImage)
      }

      const response = await API.post(
        "/Auth/register",
        data,
        {
          headers: {
            "Content-Type":
              "multipart/form-data"
          }
        }
      )

      alert(response.data.message)

      navigate("/")

    } catch (error) {

      if (error.response) {
        alert(error.response.data)
      } else {
        alert("Signup failed")
      }
    }
  }

  return (

    <div className="signupPage">

      <div className="signupCard">

        <h1>Create Account ✨</h1>

        <input
          type="text"
          name="name"
          placeholder="Name"
          onChange={handleChange}
        />

        <input
          type="email"
          name="email"
          placeholder="Email"
          onChange={handleChange}
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          onChange={handleChange}
        />

        <input
          type="file"
          accept="image/*"
          onChange={handleImage}
        />

        <button onClick={handleSignup}>
          Signup
        </button>

      </div>

    </div>
  )
}

export default Signup