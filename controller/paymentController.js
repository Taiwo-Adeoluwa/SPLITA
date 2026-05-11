const groupModel = require('../models/group');
const paymentModel = require('../models/payment');
const userModel = require('../models/user');
const otpGenerator = require('otp-generator')
const axios = require('axios')

exports.initializePayment = async (req, res)=>{
    try {
        //Get user ID from the request user
        const userId = req.user.id;
        //Get group ID from the params
        const {groupId } = req.params;

        //Check if user still exists 
        const user = await userModel.findById(userId)
        if(!user){
            return res.status(404).json({
                message: 'User not found'
            })
        };
        //Check if group still exists
        const group = await groupModel.findById(groupId)
        if(!group){
            return res.status(404).json({
                message: 'group not found'
            })
        };
        //Check if user is a member of the group
        const CheckMembership = group.members.find(member => member.toString() === userId);
        if(!CheckMembership) {
            return res.status(400).json({
                message: 'You are not a member of this group'
            })
        }


        //Generate references
        const ref = otpGenerator.generate(12, {specialChars: false, upperCaseAlphabets: false, lowerCaseAlphabets: false})
        const reference = `TCA-SPLITA-${ref}`;

        //Create payment data obaject
        const paymentData = {
            //amount: parseInt(group.contributionAmount)
            amount : Number(group.contributionAmount), 
            currency: 'NGN',
            reference,
            customer: {
                email: user.email,
                name: user.fullName
            },
            redirect_url: 'https://www.google.com/'
        }

        //Initialize payment using axios
        const response = await axios.post('https://api.korapay.com/merchant/api/v1/charges/initialize', paymentData, {
            headers: {
                Authorization: `Bearer ${process.env.KORA_API_KEY}`
            }
        })

        //Create a payment record in our database
        const payment = new paymentModel({
            amount: paymentData.amount,
            reference,
            userId,
            groupId,
            groupName: group.groupName
        })

        await payment.save();

        //send a success response
        res.status(200).json({
            message: 'Payment initialized successfully',
            data: response.data?.data,
            payment
        })

    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Error initializing payment'
        })
    }
}

exports.verifyPayment = async (req, res)=>{
    try {
        //Extract the reference from the query params
        const {reference} = req.query
        //verify the status of the payment from kora
        const {data} = await axios.get(`https://api.korapay.com/merchant/api/v1/charges/${reference}`, {
            headers: {
                Authorization: `Bearer ${process.env.KORA_API_KEY}`
            }
        });
         //update the payment in our app
            const payment = await paymentModel.findOne({reference})
            if(!payment){
                return res.status(404).json({
                    message: 'Payment not found'
                })
            }
        //Check the status update
        if(data?.status === true && data?.data.status === 'success'){
           
            //Update the status of the payment
            payment.status = data?.data.status;
            await payment.save()
            
            //send a success response
            return res.status(200).json({
                message: 'Payment verified successfully',
                data: payment
            })
        }else {
            payment.status = data?.data.status
            await payment.save();

             //Send a success response
        return res.status(200).json({
            message: 'payment verifification failed',
            data: payment
        })
        }
       
    } catch (error) {
        console.log(error.message)
        res.status(500).json({
            message: 'Error fetching payment'
        })
    }
}

exports.getAllPaymentByUser = async(req, res)=>{
    try {
        //Extract the User ID from the request user
        const userId = req.user.id;
        //check if user exists
        const user = await userModel.findById(userId)
        if(!user){
            return res.status(404).json({
                message: 'User not found'
            })
        }
        //Find all payments made by the user
        const allPayments = await paymentModel.find({userId}).sort({createdAt: -1});

        //Send a success response
        res.status(200).json({
            message: 'All payments by User',
            data: allPayments
        })
    } catch (error) {
        res.status(500).json({
            message: error.message
        })
    }
}