import React, { useEffect, useState } from "react";

let Current_Time = () => {
  // Creates a Date object representing the current date and time.
  console.log("painted");

  const [time, settime] = useState(new Date());
  useEffect(() => {
    const intervalid = setInterval(() => {
      settime(new Date());
    }, 1000);

    return () => {
      clearInterval(intervalid);
    };
  }, []);

  return (
    <div className="Text_Center">
      Current Date:{time.toDateString()}
      <div className="Time">Current Time:{time.toLocaleTimeString()}</div>
    </div>
  );
};

export default Current_Time;
