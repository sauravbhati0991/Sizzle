"use client";
import Test from "@/components/clientCom/test";
import { fetchAllCui } from "@/lib/fetchCuisine";
import { useEffect, useState } from "react";

const Myorders = () => {
  const [data, setData] = useState([]);

  useEffect(() => {
    fetchAllCui().then((res) => setData(res || []));
  }, []);

  return <Test data={data} />;
};

export default Myorders;
