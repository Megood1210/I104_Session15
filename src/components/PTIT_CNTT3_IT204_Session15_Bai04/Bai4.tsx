import React, { Component } from 'react'
type InitState = {
    progress: string
    submittedProgress: string
}
export default class Bai4 extends Component<{}, InitState> {
    constructor(props: {}){
        super(props)
        this.state = {
            progress: "",
            submittedProgress: ""
        };
    }
    handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
        this.setState({ progress: event.target.value });
    };
    
    handleSubmit = () => {
    this.setState({ submittedProgress: this.state.progress });
    };
  render() {
    return (
      <div
      style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          fontFamily: "sans-serif",
        }}
        >
        <p style={{color: "#818b86", marginRight: "5px"}}>
          Tiến độ hoàn thành:{" "}
          <span style={{ color: "#818b86"}}>
            {this.state.submittedProgress}
            {this.state.submittedProgress && "%"}
          </span>
        </p>
        <input
          type="range"
          value={this.state.progress}
          onChange={this.handleChange}
          style={{ marginBottom: "10px", padding: "5px", accentColor: "#007bff" }}
        />
        <button
          type="button"
          onClick={this.handleSubmit}
          style={{
            border: "2px solid #000",
            padding: "5px 10px",
            marginRight: "70px"
          }}
        >
          Submit
        </button>
      </div>
    )
  }
}
