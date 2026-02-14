export const loginAdmin = async (req, res) => {
    try {
        const { email, password } = req.body

        if (email === "admin@gmail.com" && password === "1234") {
            return res.json({
                success: true,
                message: "Login successful"
            })
        }

        res.status(401).json({
            success: false,
            message: "Invalid credentials"
        })

    } catch (error) {
        res.status(500).json({ message: error.message })
    }
}