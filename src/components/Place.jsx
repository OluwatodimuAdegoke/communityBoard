import React from "react";

const Place = (props) => {
  return (
    <div className="Place">
      <img src={props.image} alt="" />
      <h3>{props.name}</h3>
      <a href={props.site}>
        <div className="Button">
          <p>VISIT</p>
        </div>
      </a>
    </div>
  );
};

export default Place;
