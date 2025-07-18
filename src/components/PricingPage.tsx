
// @ts-nocheck
import React from 'react';
import { Button } from '@/components/ui/button';

interface PricingPageProps {
  onBack: () => void;
}

const PricingPage = ({ onBack }: PricingPageProps) => {
  return (
    <div className="max-w-4xl mx-auto p-6 space-y-8">
      <div className="text-center">
        <h1 className="text-3xl font-bold text-gray-900 mb-4">Pricing Plans</h1>
        <p className="text-gray-600">Choose the plan that works for you</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white border rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">Free</h3>
          <p className="text-2xl font-bold mb-4">$0/month</p>
          <ul className="text-left space-y-2 mb-6">
            <li>• 5 debates per month</li>
            <li>• Basic AI opponent</li>
            <li>• Community support</li>
          </ul>
          <Button className="w-full">Current Plan</Button>
        </div>

        <div className="bg-blue-50 border-2 border-blue-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">Pro</h3>
          <p className="text-2xl font-bold mb-4">$9.99/month</p>
          <ul className="text-left space-y-2 mb-6">
            <li>• Unlimited debates</li>
            <li>• Advanced AI</li>
            <li>• Priority support</li>
          </ul>
          <Button className="w-full">Upgrade</Button>
        </div>

        <div className="bg-purple-50 border-2 border-purple-200 rounded-lg p-6 text-center">
          <h3 className="text-xl font-bold mb-4">Team</h3>
          <p className="text-2xl font-bold mb-4">$29.99/month</p>
          <ul className="text-left space-y-2 mb-6">
            <li>• Everything in Pro</li>
            <li>• Team management</li>
            <li>• Analytics dashboard</li>
          </ul>
          <Button className="w-full">Contact Sales</Button>
        </div>
      </div>

      <div className="text-center">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
      </div>
    </div>
  );
};

export default PricingPage;
