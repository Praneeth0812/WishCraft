import { useState, useRef } from "react"
import html2canvas from "html2canvas"
import "./Preview.css"

function Preview() {

  const selectedTemplate =
    JSON.parse(
      localStorage.getItem("selectedTemplate")
    )

  const user =
    JSON.parse(
      localStorage.getItem("user")
    )

  const previewRef = useRef()

  // BACKGROUND

  const [backgroundImage, setBackgroundImage] =
    useState(selectedTemplate.image)

  // RECEIVER IMAGE

  const [receiverImage, setReceiverImage] =
    useState("")

  // TEXT

  const [heading, setHeading] =
    useState(`Dear ${user?.name || "Guest"},`)

  const [message, setMessage] =
    useState(
      "Wishing you happiness and success ✨"
    )

  // HEADING STYLE

  const [headingColor, setHeadingColor] =
    useState("#24150f")

  const [headingSize, setHeadingSize] =
    useState(48)

  const [headingFont, setHeadingFont] =
    useState("Playfair Display")

  // MESSAGE STYLE

  const [messageColor, setMessageColor] =
    useState("#24150f")

  const [messageSize, setMessageSize] =
    useState(30)

  const [messageFont, setMessageFont] =
    useState("Playfair Display")

  // RECEIVER IMAGE

  const handleReceiverImage = (e) => {

    const file = e.target.files[0]

    if (!file) return

    setReceiverImage(
      URL.createObjectURL(file)
    )
  }

  // BACKGROUND IMAGE

  const handleBackgroundImage = (e) => {

    const file = e.target.files[0]

    if (!file) return

    setBackgroundImage(
      URL.createObjectURL(file)
    )
  }

  // GENERATE CANVAS

  const generateCanvas = async () => {

    return await html2canvas(
      previewRef.current,
      {
        scale:3,
        useCORS:true,
        allowTaint:true,
        backgroundColor:null
      }
    )
  }

  // DOWNLOAD

  const downloadGreeting =
    async () => {

    try {

      const canvas =
        await generateCanvas()

      const image =
        canvas.toDataURL(
          "image/png"
        )

      const link =
        document.createElement("a")

      link.href = image

      link.download =
        "wishcraft-greeting.png"

      link.click()

    } catch (error) {

      console.log(error)

      alert(
        "Failed to download image"
      )
    }
  }

  // SHARE

  const shareGreeting =
    async () => {

    try {

      const canvas =
        await generateCanvas()

      canvas.toBlob(
        async (blob) => {

        if (!blob) return

        const file =
          new File(
            [blob],
            "wishcraft-greeting.png",
            {
              type:"image/png"
            }
          )

        if (
          navigator.share &&
          navigator.canShare?.({
            files:[file]
          })
        ) {

          await navigator.share({

            title:
            "WishCraft Greeting ✨",

            text:
            `Created using WishCraft 💌`,

            files:[file]
          })

        }

        else {

          alert(
            "Native sharing is not supported on this browser/device."
          )
        }

      })

    } catch (error) {

      console.log(error)
    }
  }

  return (

    <div className="previewPage">

      {/* LEFT PANEL */}

      <div className="editorPanel">

        <h1>
          Greeting Editor ✨
        </h1>

        <p>
          Customize your greeting instantly.
        </p>

        {/* TEMPLATE TABS */}

        <div className="templateTabs">

          <button className="activeTab">
            Birthday
          </button>

          <button>
            Festival
          </button>

          <button>
            Anniversary
          </button>

        </div>

        {/* BACKGROUND */}

        <label>
          Upload Background
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleBackgroundImage}
        />

        {/* RECEIVER */}

        <label>
          Upload Receiver Image
        </label>

        <input
          type="file"
          accept="image/*"
          onChange={handleReceiverImage}
        />

        {/* HEADING */}

        <label>
          Heading Text
        </label>

        <input
          value={heading}
          onChange={(e)=>
            setHeading(e.target.value)
          }
        />

        <label>
          Heading Color
        </label>

        <input
          type="color"
          value={headingColor}
          onChange={(e)=>
            setHeadingColor(e.target.value)
          }
        />

        <label>
          Heading Font
        </label>

        <select
          value={headingFont}
          onChange={(e)=>
            setHeadingFont(e.target.value)
          }
        >
          <option>
            Playfair Display
          </option>

          <option>
            Poppins
          </option>

          <option>
            Montserrat
          </option>

        </select>

        <label>
          Heading Font Size
        </label>

        <div className="sizeControls">

          <button
            onClick={() =>
              setHeadingSize(
                headingSize - 2
              )
            }
          >
            -
          </button>

          <span>
            {headingSize}
          </span>

          <button
            onClick={() =>
              setHeadingSize(
                headingSize + 2
              )
            }
          >
            +
          </button>

        </div>

        {/* MESSAGE */}

        <label>
          Custom Message
        </label>

        <textarea
          rows="4"
          value={message}
          onChange={(e)=>
            setMessage(e.target.value)
          }
        />

        <label>
          Message Color
        </label>

        <input
          type="color"
          value={messageColor}
          onChange={(e)=>
            setMessageColor(e.target.value)
          }
        />

        <label>
          Message Font
        </label>

        <select
          value={messageFont}
          onChange={(e)=>
            setMessageFont(e.target.value)
          }
        >
          <option>
            Playfair Display
          </option>

          <option>
            Poppins
          </option>

          <option>
            Montserrat
          </option>

        </select>

        <label>
          Message Font Size
        </label>

        <div className="sizeControls">

          <button
            onClick={() =>
              setMessageSize(
                messageSize - 2
              )
            }
          >
            -
          </button>

          <span>
            {messageSize}
          </span>

          <button
            onClick={() =>
              setMessageSize(
                messageSize + 2
              )
            }
          >
            +
          </button>

        </div>

        {/* BUTTONS */}

        <div className="buttonRow">

          <button
            className="downloadBtn"
            onClick={downloadGreeting}
          >
            Download
          </button>

          <button
            className="shareBtn"
            onClick={shareGreeting}
          >
            Share
          </button>

        </div>

      </div>

      {/* RIGHT SIDE */}

      <div className="previewContainer">

        <div
          ref={previewRef}
          className="greetingCard"
          style={{
            backgroundImage:
            `url(${backgroundImage})`
          }}
        >

          {/* PROFILE */}

          <img
            src={
              user?.profileImageUrl ||
              "https://i.pravatar.cc/150"
            }
            alt=""
            className="profileImage"
            crossOrigin="anonymous"
          />

          {/* HEADING */}

          <div
            className="headingText"
            style={{
              color:headingColor,
              fontSize:`${headingSize}px`,
              fontFamily:headingFont
            }}
          >
            {heading}
          </div>

          {/* LINE */}

          <div className="decorativeLine"></div>

          {/* MESSAGE */}

          <div
            className="messageText"
            style={{
              color:messageColor,
              fontSize:`${messageSize}px`,
              fontFamily:messageFont
            }}
          >
            {message}
          </div>

          {/* RECEIVER */}

          {receiverImage ? (

            <img
              src={receiverImage}
              alt=""
              className="receiverImage"
            />

          ) : (

            <div className="receiverPlaceholder">

              Add Receiver Image

            </div>

          )}

          {/* WATERMARK */}

          <div className="watermark">

            Made with WishCraft ✨

          </div>

        </div>

      </div>

    </div>
  )
}

export default Preview