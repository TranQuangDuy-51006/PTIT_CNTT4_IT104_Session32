import { useDispatch, useSelector } from "react-redux";

export default function Ex5() {
  const check = useSelector((data: any) => data.change.text);
  const dispatch = useDispatch();
  const handleChange = () => {
    dispatch({ type: "change" });
  };
  return (
    <div>
      <p>{check ? "Rikkei Academy" : "RikkeiSoft"}</p>
      <button onClick={handleChange}>Change state</button>
    </div>
  );
}
