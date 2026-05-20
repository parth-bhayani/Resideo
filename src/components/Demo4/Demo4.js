import Demo4Hero from "./Demo4Hero";
import WhyChooseUs from "./WhyChooseUs";
import MembershipPlans from "./MembershipPlans";
import "./Demo4.css";

const Demo4 = ({ setPage }) => {
    return (
        <div className="demo4-page">
            <Demo4Hero setPage={setPage} />
            <WhyChooseUs />
            <MembershipPlans />
        </div>
    );
};

export default Demo4;
