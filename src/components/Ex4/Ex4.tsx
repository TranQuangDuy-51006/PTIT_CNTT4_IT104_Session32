import { useDispatch, useSelector } from "react-redux";

export default function Ex4() {
  const number: number[] = useSelector((data: any) => data.numberRandom);
  const dispatch = useDispatch();
  const handleRandom = () => {
    dispatch({ type: "random" });
  };
  return (
    <div>
      <p>[{number.toString()}]</p>
      <button onClick={handleRandom}>Generate Random Number</button>
    </div>
  );
}
