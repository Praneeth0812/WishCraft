import { useNavigate } from "react-router-dom"
import "./Home.css"

function Home() {

  const navigate = useNavigate()

  const user =
    JSON.parse(
      localStorage.getItem("user")
    )

  const templates = [

    {
      id: 1,
      name: "Birthday Template",
      image: "/templates/birthday1.jpg",
      premium: false
    },

    {
      id: 2,
      name: "Birthday Celebration",
      image: "/templates/birthday2.jpg",
      premium: false
    },

    {
      id: 3,
      name: "Festival Wishes",
      image: "/templates/festival1.jpg",
      premium: false
    },

    {
      id: 4,
      name: "Premium Greeting",
      image: "/templates/premium1.jpg",
      premium: true
    }
  ]

  const openTemplate = (template) => {

    if (template.premium) {

      alert(
        "✨ Premium Template\nSubscribe to unlock."
      )

      return
    }

    localStorage.setItem(
      "selectedTemplate",
      JSON.stringify(template)
    )

    navigate("/preview")
  }

  const handleLogout = () => {

    localStorage.clear()

    navigate("/")
  }

  return (

    <div className="homePage">

      <div className="overlay">

        {/* TOP NAVBAR */}

        <div className="topNavbar">

          <div>

            <h1 className="brandTitle">
              WishCraft ✨
            </h1>

            <p className="brandSubtitle">
              Create Beautiful Personalized Greetings
            </p>

          </div>

          <div className="navRight">

            <div className="userProfile">

              <img
                src={
                  user?.profileImageUrl ||
                  "https://i.pravatar.cc/100"
                }
                alt=""
              />

              <span>
                {user?.name || "Guest"}
              </span>

            </div>

            <button
              className="logoutBtn"
              onClick={handleLogout}
            >
              Logout
            </button>

          </div>

        </div>

        {/* HEADER */}

        <div className="homeHeader">

          <h2>
            Explore Our Greeting Templates 🎉
          </h2>

          <p>
            Choose a design and customize it instantly
          </p>

        </div>

        {/* TEMPLATE GRID */}

        <div className="templateGrid">

          {templates.map((template) => (

            <div
              key={template.id}
              className="templateCard"
              onClick={() => openTemplate(template)}
            >

              <img
                src={template.image}
                alt=""
              />

              <div className="templateOverlay">

                <h3>
                  {template.name}
                </h3>

                {template.premium && (

                  <span>
                    PREMIUM
                  </span>

                )}

              </div>

            </div>

          ))}

        </div>

      </div>

    </div>
  )
}

export default Home