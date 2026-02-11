import Header from "./Header";
import Footer from "./Footer";
import Home from "./Home";

function App() {
  return (
    <div style={styles.app}>
      <Header />
      <div style={styles.content}>
        <Home />
      </div>
      <Footer />
    </div>
  );
}

const styles = {
  app: {
    display: "flex",
    flexDirection: "column",
    minHeight: "100vh",
  },
  content: {
    flex: 1,
  },
};

export default App;
