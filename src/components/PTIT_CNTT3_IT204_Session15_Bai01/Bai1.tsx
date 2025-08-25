import React, { Component } from 'react'

type InitState = {
  email: string
}

export default class Bai1 extends Component<{}, InitState> {
  constructor(props: {}) {
    super(props)
    this.state = {
      email: ""
    }
  }

  // Hàm xử lý khi nhập email
  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ email: event.target.value })
  }

  handleSubmit = () => {
    if (this.state.email.trim() === "") {
      alert("Email không được để trống")
    } else {
      console.log(this.state);
      
    }
  }

  render() {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: "sans-serif"
        }}
      >
        <div>
          <h2>Form</h2>
          <label style={{ color: "#686b6e" }}>Email</label>
          <br />
          <input
            type="email"
            name="email"
            value={this.state.email}
            onChange={this.handleChange}
          />
          <button
            type="button"
            onClick={this.handleSubmit}
            style={{
                border: "2px solid #000"
            }
            }
          >
            Submit
          </button>
        </div>
      </div>
    )
  }
}
