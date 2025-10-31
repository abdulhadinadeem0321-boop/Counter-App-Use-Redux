import React from "react";
import "./Counter.css";
import { motion } from "framer-motion";
import { useSelector, useDispatch } from "react-redux";
import { increment, decrement, reset } from "../features/counterslice";

const Counter = () => {
  const count = useSelector((state) => state.counter.value);
  const dispatch = useDispatch();

  return (
    <div className="counter-container">
      <motion.h1
        className="counter-heading"
        initial={{ opacity: 0, y: -50 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.7 }}
      >
         Counter App 
      </motion.h1>

      <motion.div
        className="counter-display"
        key={count}
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.4 }}
      >
        {count}
      </motion.div>

      <div className="button-group">
        <motion.div
          className="btn-wrapper"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <button className="btn plus" onClick={() => dispatch(increment())}>
            +
          </button>
          <span className="hover-text">Add</span>
        </motion.div>

        <motion.div
          className="btn-wrapper"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <button className="btn minus" onClick={() => dispatch(decrement())}>
            -
          </button>
          <span className="hover-text">Subtract</span>
        </motion.div>

        <motion.div
          className="btn-wrapper"
          whileHover={{ scale: 1.1 }}
          transition={{ type: "spring", stiffness: 300 }}
        >
          <button className="btn reset" onClick={() => dispatch(reset())}>
            Reset
          </button>
          <span className="hover-text">Reset</span>
        </motion.div>
      </div>
    </div>
  );
};

export default Counter;
