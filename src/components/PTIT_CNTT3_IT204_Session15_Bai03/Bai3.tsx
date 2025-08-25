import React, { Component } from "react";

type InitState = {
  birthday: string;
  submittedBirthday: string;
};

export default class Bai3 extends Component<{}, InitState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      birthday: "",
      submittedBirthday: ""
    };
  }

  handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    this.setState({ birthday: event.target.value });
  };

  handleSubmit = () => {
    this.setState({ submittedBirthday: this.state.birthday });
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
        <p style={{color: "#818b86", marginRight: "50px"}}>
          Ngày sinh:{" "}
          <span style={{ color: "#818b86"}}>
            {this.state.submittedBirthday}
          </span>
        </p>
        <input
          type="date"
          value={this.state.birthday}
          onChange={this.handleChange}
          style={{ marginBottom: "10px", padding: "5px" }}
        />

        <button
          type="button"
          onClick={this.handleSubmit}
          style={{
            border: "2px solid #000",
            padding: "5px 10px",
            cursor: "pointer",
            marginRight: "60px"
          }}
        >
          Submit
        </button>
      </div>
    );
  }
}
