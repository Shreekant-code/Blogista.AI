import mongoose from "mongoose";

const SectionSchema = new mongoose.Schema(
  {
    heading: {
      type: String,
      required: true,
      trim: true,
    },
    content: {
      type: String,
      required: true,
    },
  },
  { _id: false }
);


const PostSchema = new mongoose.Schema(
  {
   
    title: {
      type: String,
      required: true,
      trim: true,
    },

   

    metaDescription: {
      type: String,
      required: true,
      maxlength: 160,
    },


    sections: {
      type: [SectionSchema],
      required: true,
    },

    images: {
      type: [String],
      default: [],
      validate: {
        validator: (val) => val.length <= 5,
        message: "Max 5 images allowed",
      },
    },

   
    type: {
      type: String,
      enum: ["manual", "ai"],
      required: true,
    },

  
    createdBy: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
    },

    status: {
      type: String,
      enum: ["draft", "published"],
      default: "draft",
    },
  },
  { timestamps: true }
);

const Blog =
  mongoose.models.Blog ||
  mongoose.model("Blog", PostSchema);

export default Blog;

