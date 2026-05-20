import Demo5Hero from "./Demo5Hero";
import WhyChooseUs from "./WhyChooseUs";
import Testimonials from "./Testimonials";
import "./Demo5.css";

const Demo5 = ({ setPage }) => {
    return (
        <div className="demo5-page">
            <Demo5Hero setPage={setPage} />
            <WhyChooseUs />
            <Testimonials />
        </div>
    );
};

export default Demo5;
