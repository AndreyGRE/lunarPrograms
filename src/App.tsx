import "./App.css";
import SerchPanel from "./components/SerchPanel";
import ContactPanel from "./components/ContactPanel";

function App() {
  
    return (
        <>
            <div className="h-screen bg-star-night flex flex-col gap-10" >
				<div className="flex flex-col items-center gap-5 mt-20">
					<div className="text-5xl text-gray-100">Contact List on JS</div>
					<a className="text-4xl text-gray-300">GitHub Repository link</a>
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
