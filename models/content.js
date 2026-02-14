import mongoose from "mongoose";

const faqSchema = new mongoose.Schema({
    question: String,
    answer: String
})

const contentSchema = new mongoose.Schema({
    hero: {
        title: String,
        subtitle: String,
        price: String
    },

    overview: {
        description: String
    },

    amenities: {
        title: String,
        description: String
    },

    construction: {
        status: String
    },

    nearby: {
        title: {
            type: String,
            default: "Nearby Connectivity"
        },
        description: {
            type: String,
            default: "Metro 5 mins | Airport 20 mins | School 10 mins"
        }
    },

    about: {
        title: {
            type: String,
            default: "About Us"
        },
        description: {
            type: String,
            default: "We are one of the leading real estate developers."
        }
    },

    faq: [faqSchema]
}, { timestamps: true })

const Content = mongoose.model("Content", contentSchema)

export default Content;