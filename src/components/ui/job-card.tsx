"use client";

import { motion } from "framer-motion";
import { Job } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Clock, DollarSign, User } from "lucide-react";

interface JobCardProps {
  job: Job;
  index: number;
}

export function JobCard({ job, index }: JobCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col bg-white border-stone-200 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-300 cursor-pointer group">
        <CardHeader>
          <div className="flex justify-between items-start gap-4">
            <CardTitle className="text-xl font-display font-bold text-stone-900 group-hover:text-teal-700 transition-colors">
              {job.title}
            </CardTitle>
            <Badge variant="secondary" className="bg-teal-50 text-teal-700 border border-teal-200">
              <DollarSign className="w-3 h-3 mr-1 inline" />
              {job.budget}
            </Badge>
          </div>
          <CardDescription className="flex items-center gap-4 text-xs text-stone-500 mt-2 font-medium">
            <span className="flex items-center">
              <User className="w-3 h-3 mr-1" />
              {job.clientName}
            </span>
            <span className="flex items-center">
              <Clock className="w-3 h-3 mr-1" />
              {job.postedAt}
            </span>
          </CardDescription>
        </CardHeader>
        <CardContent className="flex-1">
          <p className="text-sm text-stone-600 line-clamp-3 mb-5 font-normal leading-relaxed">
            {job.description}
          </p>
          <div className="flex flex-wrap gap-2 mt-auto">
            {job.skills.slice(0, 3).map((skill) => (
              <Badge key={skill} variant="outline" className="border-stone-200 text-stone-600 bg-stone-50">
                {skill}
              </Badge>
            ))}
            {job.skills.length > 3 && (
              <Badge variant="outline" className="border-stone-200 text-stone-600 bg-stone-50">
                +{job.skills.length - 3}
              </Badge>
            )}
          </div>
        </CardContent>
        <CardFooter>
          <Button variant="default" className="w-full font-medium bg-white border border-stone-200 text-stone-700 hover:bg-teal-600 hover:text-white hover:border-transparent transition-all duration-300 shadow-sm">
            View Project Details
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
