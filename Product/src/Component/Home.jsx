import React, { useEffect, useState } from "react";
import styles from "./Home.module.css";
import { useDispatch } from "react-redux";
import { additem } from "../Store/Coslice";
import data from "./Data";
function Home() {
   
  const dispatch = useDispatch();
   
  return (
    <>
      {data.length == 0 ? (
        <h1>Not Internet Connection</h1>
      ) : (
        <div
          className={`d-flex flex-wrap justify-content-between ${styles.heading}`}
        >
          {data.map((e) => (
            <div
              key={e.id}
              className={`card m-3  ${styles.width}`}
              style={{ width: "17rem" }}
            >
              <img className={`${styles.image}`} src={`${e.img}`} />

              <div className="card-body pt-1">
                <h5 className={`${styles.text} card-title m-0`}>
                  {e.title}
                </h5>
                <div className="fw-semibold">
                  <span className="fs-5">
                    {(e.price - (e.price * e.discount) / 100).toFixed(2)}
                  </span>
                 
                  <span className=" text-body-tertiary mx-2"> M.R.P.:
                   <span className="text-decoration-line-through">&#8377;{e.price}
                  </span></span>
                  <span className="px-2 text-success">{e.discount}%</span>
                </div>
                <div className="text-capitalize">Color: {e.color}</div>
                <button
                  className="btn btn-primary"
                  onClick={() => dispatch(additem(e))}
                >
                  Add to Card
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </>
  );
}
export default Home;
