import React from "react";
import "./ExclusivesPage.css";

const ExclusivesPage = () =>{
    const data = [
        {
            title: "Chic Apartment in Downtown",
            details: "2 BD|2 BA|920 SF",
            price: "$890,000",
            img : "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-28-1920x1280.jpg",
        },
        {
            title: "Sophisticated House With a French Touch",
            details: "3 BD|2 BA|2800 SF",
            price: "$7,000 /mo",
            img : "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-31-1920x1280.jpg",
        },
        {
            title: "Stylish Downtown Apartment",
            details: "3 BD|2 BA|1150 SF",
            price: "$4,300 /mo",
            img : "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-26-1920x1280.jpg",
        },
        {
            title: "Modern Apartment in Mission District",
            details: "5 BD|4 BA|2268 SF",
            price: "$1,495,000",
            img : "	https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-25-1920x1280.jpg",
        },
        {
            title : "Wonderful View House",
            details: "5 BD|4 BA|4816 SF",
            price: "$3,495,000",
            img: "https://pixelprime.co/themes/resideo-wp/demo-8/wp-content/uploads/2020/07/prop-20-1920x1280.jpg"
        },
    ];

    return(
        <section className="exclusives-page">
            <div className="banner">
                <h1>Resideo Exclusives</h1>
                <p>Get the best offer by testing the market privately.</p>
            </div>

            {data.map((item,index) => (
                <div
                key={index}
                className={`row ${index % 2 !==0 ? "reverse" : ""}`}
                >
                    <div className="text">
                        <h2>{item.title}</h2>
                        <p className="details">{item.details}</p>
                        <h3>{item.price}</h3>
                        <button>VIEW DETAILS -</button>
                    </div>

                    <div className="image"
                    style={{background : `url(${item.img})`}}>
                        
                    </div>
                </div>
            ))}
        </section>
    );
};

export default ExclusivesPage;