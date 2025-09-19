import { useSelector } from "react-redux";

import Ex1 from "./components/Ex1/Ex1";
import Ex2 from "./components/Ex2/Ex2";
import Ex3 from "./components/Ex3/Ex3";
import Ex4 from "./components/Ex4/Ex4";
import Ex5 from "./components/Ex5/Ex5";
import Ex6 from "./components/Ex6/Ex6";
import Index from "./page/Index";

export default function App() {
  const login = useSelector((state: any) => state.login);
  console.log("Thông tin đăng nhập: ", login);

  return (
    <div>
      {/* <Ex1 /> */}
      {/* <Ex2 /> */}
      {/* <Ex3 /> */}
      {/* <Ex4 /> */}
      {/* <Ex5 /> */}
      {/* <Ex6 /> */}
      {<Index />}
    </div>
  );
}
