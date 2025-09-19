import { useDispatch, useSelector } from "react-redux";

export default function Ex3() {
  const result: any = useSelector((data: any) => {
    console.log("data", data);
    return data.counter;
  });
  const dispatch = useDispatch();
  const increase = () => {
    dispatch({ type: "INCREMENT" });
  };
  const reduce = () => {
    dispatch({ type: "reduce" });
  };
  return (
    <div>
      <p>Giá tri count:{result.count}</p>
      <button onClick={increase}>Tăng</button>
      <button onClick={reduce}>Giảm</button>
    </div>
  );
}
