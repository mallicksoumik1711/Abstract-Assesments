
import './App.css';
import { Component } from 'react';
import HeroSection from './components/herosection';
import Footer from './components/footer';
import { FormSection } from './components/formsection';

class App extends Component {

  state = {
    isLoggedIn: false
  }

  toggleLogin = () => {
    this.setState({ isLoggedIn: !this.state.isLoggedIn });
  };

  render() {
    return (
      <div>
        <div className="navbar bg-primary d-flex align-items-center justify-content-between text-light p-2" style={{ height: "10vh" }}>
          <div className="logo">
            Logo
          </div>
          <div className="links mx-auto align-items-center">
            <ul className="d-flex gap-4 list-unstyled m-0">
              <li>Home</li>
              <li>About</li>
              <li>Contact</li>
            </ul>
          </div>

          <div className="btns">
            <button onClick={this.toggleLogin}>
              {this.state.isLoggedIn ? "Logout" : "Login"}
            </button>
          </div>

        </div>
        {this.state.isLoggedIn ? <FormSection /> : <HeroSection />}

        <Footer />
      </div>
    )
  }
}

export default App;
