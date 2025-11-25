// const heading = React.createElement("h1", { id: "heading" }, "Hello World from react!");
// const root = ReactDOM.createRoot(document.getElementById("root"));
// root.render(heading)

const parent = React.createElement("div", { id: "parent" }, [
	React.createElement("div", { id: "child" }, [
		React.createElement("h1", {}, "I'm from h1 tag"),
		React.createElement("h2", {}, "I'm from h2 tag")
	]),
	React.createElement("div", { id: "child2" }, [
		React.createElement("h1", {}, "I'm from child 2 h1 tag"),
		React.createElement("h2", {}, "I'm from child 2 h2 tag")
	])
])

const root = ReactDOM.createRoot(document.getElementById("root"));
root.render(parent)