import React from "react";
import "./Landing.css";
import "bootstrap/dist/css/bootstrap.min.css";
import "@fortawesome/fontawesome-free/css/all.min.css"; 


const logo = "/assets/images/codesquid_logo.png";
const illustration = "/assets/images/illustration.png";

function Landing() {
  console.log("Logo URL:", logo); 
  console.log("Illustration URL:", illustration); 
  return (
    <div className="container-fluid landing-page d-flex p-0">
    
    
      <div className="left-panel d-flex flex-column justify-content-center align-items-center text-white text-center">
        <div className="logo mb-4 d-flex align-items-center gap-2">
          <img
            src="https://cdn-icons-png.freepik.com/512/16755/16755057.png"
            alt="CodeSquid Logo"
            className="logo-img me-2"
            width="40"
            height="40"
          />
          <h2 className="m-0">CodeSquid</h2>
        </div>
        <div className="illustration mb-4">
          <img
            src="https://ir360.accentureanalytics.com/_next/image?url=/_next/static/media/login-hero-icon.a211f036.png&w=1080&q=75"
            alt="Developer Illustration"
            className="img-fluid"
          />
        </div>
        <h4 className="fw-bold mb-2">Online Community For</h4>  <h4>Front-end Developers</h4>
        <p className="px-4 small">
          Lorem ipsum dolor sit amet, consectetur adipiscing <br></br> 
           elit, sed do eiusmod tempor incididunt.
        </p>
      </div>

      {/* Right Panel */}
      <div className="right-panel d-flex flex-column justify-content-center align-items-center">
        <h3 className="fw-bold mb-5 text-center">
          Welcome back to the
          <br />
          CodeSquid Community
        </h3>

        <div className="oauth-buttons d-flex gap-3 justify-content-center mb-5">
          <button className="oauth-btn d-flex align-items-center gap-2">
            <img
              src="https://cdn-icons-png.flaticon.com/512/2991/2991148.png"
              alt="google"
              width="16"
            />
            Log In with Google
          </button>
          <button className="oauth-btn d-flex align-items-center gap-2">
            <img
              src="https://cdn-icons-png.flaticon.com/512/733/733609.png"
              alt="github"
              width="16"
            />
            Log In with Github
          </button>
        </div>

        <form className="login-form">
          <div className="form-group mb-3">
            <label className="form-label">Email or Username</label>
            <input
              type="text"
              className="form-control"
              defaultValue="johndadev"
            />
          </div>
          <div className="form-group mb-4">
            <label className="form-label">Password</label>
            <div className="password-input position-relative">
              <input
                type="password"
                className="form-control"
                defaultValue="************"
              />
              <span className="password-toggle">
                <i className="fa-solid fa-eye"></i>
              </span>
            </div>
          </div>

          <div className="form-check-row d-flex align-items-center justify-content-between mb-4">
            <div className="form-check d-flex align-items-center">
              <input
                className="form-check-input me-2"
                type="checkbox"
                id="rememberMe"
                defaultChecked
              />
              <label className="form-check-label" htmlFor="rememberMe">
                Remember me
              </label>
            </div>
            <button type="submit" className="btn login-btn-oval text-light">
              LOG IN
            </button>
          </div>
        </form>

        <p className="signup-text text-center mt-4 mb-0">
          No Account yet?{" "}
          <a href="#" className="signup-link">
            SIGN UP
          </a>
        </p>
      </div>
    </div>
  );
}

export default Landing;