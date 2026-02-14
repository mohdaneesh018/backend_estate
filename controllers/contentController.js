import Content from "../models/content.js";

export const getContent = async (req, res) => {
    try {
        let content = await Content.findOne();

        if (!content) {
            content = await Content.create({
                hero: {
                    title: "Luxury Living",
                    subtitle: "Smart Living Redefined",
                    price: "₹ 69.99 Lacs"
                },
                overview: {
                    description: "This is project overview section."
                },
                amenities: {
                    title: "World Class Amenities",
                    description: "Gym, Pool, Garden and more."
                },
                nearby: {
                    title: "Nearby Connectivity",
                    metroDistance: "5 Minutes Away",
                    airportDistance: "20 Minutes Away",
                    schoolDistance: "10 Minutes Away"
                },
                about: {
                    title: "About Us",
                    description: "About our real estate project."
                },
                construction: {
                    status: "Under Construction"
                },
                faq: []
            });
        }

        res.status(200).json(content);

    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};

export const updateContent = async (req, res) => {
    try {

        const existing = await Content.findOne();

        if (!existing) {
            const newContent = await Content.create(req.body);
            return res.status(200).json(newContent);
        }

        const updated = await Content.findByIdAndUpdate(
            existing._id,
            req.body,
            { new: true }
        );

        res.status(200).json(updated);
    } catch (error) {
        res.status(500).json({ message: error.message });
    }
};