import React, { Component } from 'react'

type InitState = {
  color: string
  submittedColor: string
}

export default class Bai2 extends Component<{}, InitState> {
  constructor(props: {}) {
    super(props)
    this.state = {
      color: "#000000", // mặc định màu đen
      submittedColor: ""
    }
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ color: event.target.value })
  }

  handleSubmit = () => {
    this.setState({ submittedColor: this.state.color })
  }

  render() {
    return (
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          flexDirection: "column",
          fontFamily: "sans-serif",
        }}
      >
        <h2>
          Color:{" "}
          <span style={{ color: this.state.submittedColor }}>
            {this.state.submittedColor}
          </span>
        </h2>

        <h3 style={{ marginRight: "20px"}}>Form</h3>

        <label style={{ marginBottom: "5px", marginRight: "5px", color: "#686b6e" }}>Màu sắc</label>
        <input
          type="color"
          value={this.state.color}
          onChange={this.handleChange}
          style={{ marginBottom: "10px", width: "80px", height: "40px", marginLeft: "10px" }}
        />
        <button
          type="button"
          onClick={this.handleSubmit}
          style={{
            border: "2px solid #000",
            padding: "5px 10px",
            marginRight: "5px"
          }}
        >
          Submit
        </button>
      </div>
    )
  }
}

