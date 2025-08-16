import Heading from "../componnts/heading";
import Current_Time from "../componnts/Current_Time";
import Details from "../componnts/Details";
import Container from "../componnts/Container";
function App() {
  console.log("app");
  return (
    <div>
      <center>
        <Container>
          <Heading />
          <Details />
          <Current_Time />
        </Container>
      </center>
    </div>
  );
}
export default App;
