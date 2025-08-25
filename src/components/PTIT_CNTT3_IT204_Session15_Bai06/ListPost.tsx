import React, { Component } from "react";
import DetailPost from "./DetailPost";

type Post = {
  id: number;
  title: string;
  content: string;
  author: string;
};

type InitState = {
  posts: Post[];
};

export default class ListPost extends Component<{}, InitState> {
  constructor(props: {}) {
    super(props);
    this.state = {
      posts: [
        { id: 1, title: "Tại sao nên học ReactJS", content: "Học React để đi làm", author: "David" },
        { id: 2, title: "Props trong ReactJS", content: "Props giúp chuyền dữ liệu con xuống component cha", author: "Linda" },
        { id: 3, title: "Sate trong ReactJS là gì", content: "State giúp trữ trạng thái dữ liệu bên trong một component", author: "David" },
      ],
    };
  }

  render() {
    return (
      <div>
        <h2 style={{ marginLeft: "510px"}}>Danh sách bài viết</h2>
        {this.state.posts.map((post) => (
          <DetailPost key={post.id} post={post} />
        ))}
      </div>
    );
  }
}
