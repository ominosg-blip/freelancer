"use client";

import { motion } from "framer-motion";
import { Freelancer } from "@/lib/mock-data";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardFooter, CardHeader } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Star, Briefcase } from "lucide-react";

interface FreelancerCardProps {
  freelancer: Freelancer;
  index: number;
}

export function FreelancerCard({ freelancer, index }: FreelancerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, delay: index * 0.1 }}
    >
      <Card className="h-full flex flex-col bg-white border-stone-200 shadow-sm hover:shadow-md hover:border-teal-200 transition-all duration-300 cursor-pointer group text-center items-center pt-8">
        <CardHeader className="pb-2 flex flex-col items-center">
          <div className="w-24 h-24 rounded-full bg-stone-100 flex items-center justify-center text-3xl font-display font-bold text-teal-700 mb-5 border-4 border-white shadow-sm group-hover:scale-105 transition-transform duration-500">
            {freelancer.avatar}
          </div>
          <h3 className="text-xl font-display font-bold text-stone-900 group-hover:text-teal-700 transition-colors">
            {freelancer.name}
          </h3>
          <p className="text-sm font-medium text-stone-500 mt-1">
            {freelancer.role}
          </p>
        </CardHeader>
        <CardContent className="flex-1 w-full mt-3">
          <div className="flex justify-center gap-4 text-xs text-stone-500 mb-5 font-medium">
            <span className="flex items-center text-stone-700 font-semibold">
              <Star className="w-4 h-4 mr-1 fill-amber-400 text-amber-400" />
              {freelancer.rating}
            </span>
            <span className="flex items-center">
              <Briefcase className="w-4 h-4 mr-1" />
              {freelancer.jobsCompleted} tasks
            </span>
            <span className="font-bold text-stone-900">
              {freelancer.hourlyRate}
            </span>
          </div>
          <div className="flex flex-wrap justify-center gap-2 mt-auto">
            {freelancer.skills.slice(0, 3).map((skill) => (
              <Badge key={skill} variant="secondary" className="bg-stone-50 text-stone-600 border border-stone-200 group-hover:border-teal-200 transition-colors">
                {skill}
              </Badge>
            ))}
          </div>
        </CardContent>
        <CardFooter className="w-full pb-6">
          <Button variant="outline" className="w-full border-stone-200 bg-white hover:bg-teal-50 hover:border-teal-200 text-stone-700 hover:text-teal-800 transition-all duration-300 rounded-xl shadow-sm">
            View Profile
          </Button>
        </CardFooter>
      </Card>
    </motion.div>
  );
}
