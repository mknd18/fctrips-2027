import { Types } from "mongoose";
import { PopulatedAuthor, PopulatedTag } from "../types/BlogTypes";
import { PopulatedDestinationInPackage } from "../types/PackageTypes";

export const isPopulatedAuthor = (
  author: PopulatedAuthor | Types.ObjectId,
): author is PopulatedAuthor => {
  return (author as PopulatedAuthor)._id !== undefined;
};

export const isPopulatedTag = (
  tag: PopulatedTag | Types.ObjectId,
): tag is PopulatedTag => {
  return (tag as PopulatedTag)._id !== undefined;
};

export const isPopulatedDestination = (
  dest: PopulatedDestinationInPackage | Types.ObjectId,
): dest is PopulatedDestinationInPackage => {
  return (dest as PopulatedDestinationInPackage)._id !== undefined;
};
