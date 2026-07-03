import "./Categories.css";

function CategoryFilter() {

  const categories = [
    "All",
    "Technical",
    "Cultural",
    "Workshop",
    "Sports",
    "Academic",
    "Other"
  ];

  return (

    <div className="categories">

      {
        categories.map((category,index)=>(

          <button key={index}>
            {category}
          </button>

        ))
      }

    </div>

  );

}

export default CategoryFilter;