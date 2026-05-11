const mongoose = require('mongoose');
const groupSchema = new mongoose.Schema({
    groupName: {
        type: String,
        require: true,
        trim: true
    },
    createdBy: {
        type: mongoose.Schema.Types.ObjectId,
        ref: 'userInfo',
        required: true
    },
    members: [{
        type: mongoose.SchemaTypes.ObjectId,
        ref: 'userInfo'
    }],
    contributionAmount: {
        type: String,
        require: true,
        trim: true
    },
    contributionFrequency: {
        type: String,
        enum:['Daily', 'Weekly', 'Monthly'],
        require: true,
        trim: true
    },
    payoutFrequency: {
        type: String,
        enum:['Daily', 'Weekly', 'Monthly'],
        trim: true
    },
    describeGroup : {
        type: String,
        require: true,
        trim: true
    },
    totalMembers: {
        type: String,
        require: true,
        trim: true
    },
    },
{timestamps:true},
);
const groupModel = mongoose.model('groupInfo', groupSchema);

module.exports = groupModel