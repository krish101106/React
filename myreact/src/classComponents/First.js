import React, { Component } from 'react'

export default class first extends Component {
    render() {
        return (
            <div>
                <p>Name: {this.props.name}</p>
                <p>Age: {this.props.age}</p>
                <p>Branch: {this.props.branch}</p>
                <p>Marks: {this.props.marks}</p>
                <img src={this.props.img} alt="Student" />
            </div>
        )
    }
}
