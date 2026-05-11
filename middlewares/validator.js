const joi = require('joi')

exports.signupValidator = (req, res, next)=>{

    const schema = joi.object({
        fullName: joi.string().trim().pattern(/^[A-Za-z\s]{4,}$/).required().messages({
            'any.required': 'Full name is required',
            'string.empty': 'Full name cannot be empty',
            'string.pattern.base': 'Full name cannot contain numbers and must be at least 4 characters'
        }),
        email: joi.string().email().required().messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Email must be a valid email'
        }),
        phoneNumber: joi.string().pattern(/^\d{11}$/).required().messages({
          'any.required': 'Phone number is required',
          'string.empty': 'Phone number cannot be empty',
          'string.pattern.base': 'Phone number must only contain numbers and must be 11 digits'  
        }),
        password: joi.string().pattern(/^(?=.*[A-Z]).{8,}$/).required().messages({
          'any.required': 'Password is required',
          'string.empty': 'Password cannot be empty',
          'string.pattern.base': 'Password must be at least 8 characters and must include 1 uppercase and 1 lowercase' 
        }),
        role: joi.string().optional()
    })

    const { error } = schema.validate(req.body);
    // console.log(error.details[0])
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        })
    }

    next()
}

exports.addValidator = (req, res, next)=> {
    const schema = joi.object({
        groupName: joi.string().trim().pattern(/^(?=.*[A-Z])(?=.*[a-z]).{5,}$/
).required().messages({
    'any.required': 'Group name is required',
    'string.empty': 'Group name is not allowed to be empty',
    'string.pattern.base': 'Group name must not be less than 5 characters and must contain at least 1 uppercase and one lowercase'
}),
contributionAmount: joi.string().pattern(/^\d{5,}$/
).required().messages({
    'any.required': 'Contribution amount field is required',
    'string.empty': 'Contribution amount is not allowed to be empty',
    'string.pattern.base': 'contribution amount can only be numbers and cannot be less than 5 digits'
}),
contributionFrequency: joi.string().pattern(/^(daily|weekly|monthly)$/i
).required().messages({
     'any.required': 'Contribution frequency field is required',
    'string.empty': 'Contribution frequency is not allowed to be empty',
    'string.pattern.base': 'contribution frequency is strictly daily, weekly or monthly'
}),
payoutFrequency: joi.string().pattern(/^(daily|weekly|monthly)$/i
).required().messages({
     'any.required': 'Payout frequency field is required',
    'string.empty': 'Payout frequency is not allowed to be empty',
    'string.pattern.base': 'Payout frequency is strictly daily, weekly or monthly'
}),
describeGroup: joi.string().trim().pattern(/^[A-Za-z](?!.*  )[A-Za-z ]{18,48}[A-Za-z]$/
).required().messages({
    'any.required': 'Describe group field is required',
    'string.empty': 'Describe group is not allowed to be empty',
    'string.pattern.base': 'Describe group can only be letters and can only contain atleast 20 characters and maximum 50 characters'
}),
totalMembers: joi.string().pattern(/^([2-9]|1[0-2])$/
).required().messages({
    'any.required': 'Total members field is required',
    'string.empty': 'Total members is not allowed to be empty',
    'string.pattern.base': 'Total members can only be numbers and cannot be more than 2 digits with minimum members of 2 and maximum 12'
})
    })
    const {error} =  schema.validate(req.body);
    // console.log(error.details[0])
   
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        })
    }
    next()
}

exports.resetPasswordValidator = (req, res, next)=>{
    const schema = joi.object({
        email: joi.string().email().required().messages({
            'any.required': 'Email is required',
            'string.empty': 'Email cannot be empty',
            'string.email': 'Email must be a valid email'
        }),
        otp: joi.string().pattern(/^\d{6}$/).required().messages({
          'any.required': 'OTP is required',
          'string.empty': 'OTP cannot be empty',
          'string.pattern.base': 'OTP must only contain numbers and must be 6 digits'  
        }),
        password: joi.string().pattern(/^(?=.*[A-Z]).{8,}$/).required().messages({
          'any.required': 'Password is required',
          'string.empty': 'Password cannot be empty',
          'string.pattern.base': 'Password must be at least 8 characters and must include 1 uppercase and 1 lowercase' 
        }),
        confirmPassword: joi.string().required().valid(joi.ref('password')).messages({
          'any.only': 'confirm password must match password',
          'any.required': 'confirm password is required'
        })
    })

    const { error } = schema.validate(req.body);
    // console.log(error.details[0])
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        })
    }

    next()
}

exports.changePasswordValidator = (req, res, next)=>{
    const schema = joi.object({
        oldPassword: joi.string().pattern(/^(?=.*[A-Z]).{8,}$/).required().messages({
          'any.required': 'old password is required',
          'string.empty': 'old password cannot be empty',
          'string.pattern.base': 'old password must be at least 8 characters and must include 1 uppercase and 1 lowercase'
        }),
        newPassword: joi.string().pattern(/^(?=.*[A-Z]).{8,}$/).required().messages({
          'any.required': 'new password is required',
          'string.empty': 'new password cannot be empty',
          'string.pattern.base': 'new password must be at least 8 characters and must include 1 uppercase and 1 lowercase' 
        }),
        confirmPassword: joi.string().required().valid(joi.ref('newPassword')).messages({
          'any.only': 'confirm password must match New password',
          'any.required': 'confirm password is required'
        })
    })

    const { error } = schema.validate(req.body);
    // console.log(error.details[0])
    if (error) {
        return res.status(400).json({
            message: error.details[0].message
        })
    }

    next()
}

