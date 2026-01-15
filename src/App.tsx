import "./App.css";
import SerchPanel from "./components/SerchPanel";
import ContactPanel from "./components/ContactPanel";

function App() {
  
    return (
        <>
            <div className="h-screen bg-star-night" >
				<div className="">
					<div>Contact List on JS</div>
					<a>GitHub Repository link</a>
				</div>
				<div>
					<SerchPanel />
					<ContactPanel />
				</div>
			</div>
        </>
    );
}

export default App;
