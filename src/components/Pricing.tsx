import React, { useState } from 'react';
import { Check, X, Star, Zap, Crown, Sparkles } from 'lucide-react';

const Pricing: React.FC = () => {
  const [billingCycle, setBillingCycle] = useState<'monthly' | 'yearly'>('monthly');
  
  const plans = [
    {
      name: 'Starter',
      description: 'Perfect for hobbyists and beginners',
      price: { monthly: 0, yearly: 0 },
      icon: Sparkles,
      gradient: 'from-gray-600 to-gray-800',
      features: [
        '10 Audio Formats Supported',
        '15 Visualizer Modes',
        '720p Export Quality',
        'Basic Templates',
        'Community Support',
        'Mobile App Access'
      ],
      notIncluded: [
        'Commercial License',
        'Advanced Analytics',
        'API Access',
        'Priority Support'
      ],
      popular: false,
      cta: 'Get Started Free'
    },
    {
      name: 'Creator',
      description: 'For content creators and professionals',
      price: { monthly: 19, yearly: 15 },
      icon: Zap,
      gradient: 'from-indigo-600 to-purple-600',
      features: [
        '50+ Audio Formats',
        'All 60+ Visualizer Modes',
        '4K Export Quality',
        'Premium Templates',
        'Advanced Analytics',
        'Priority Support',
        'Commercial License',
        'API Access',
        'Custom Branding'
      ],
      notIncluded: [
        'White-label Solutions',
        'Dedicated Account Manager'
      ],
      popular: true,
      cta: 'Start Free Trial'
    },
    {
      name: 'Enterprise',
      description: 'For teams and large organizations',
      price: { monthly: 99, yearly: 79 },
      icon: Crown,
      gradient: 'from-yellow-600 to-orange-600',
      features: [
        'Unlimited Audio Formats',
        'Custom Visualizer Creation',
        '8K Export Quality',
        'White-label Solutions',
        'Dedicated Account Manager',
        'SLA Guarantee',
        'Custom Integrations',
        'Advanced Security',
        'Team Collaboration',
        'On-premise Deployment'
      ],
      notIncluded: [],
      popular: false,
      cta: 'Contact Sales'
    }
  ];

  const getDisplayPrice = (plan: any) => {
    const price = billingCycle === 'yearly' ? plan.price.yearly : plan.price.monthly;
    return price === 0 ? 'Free' : `$${price}`;
  };

  const getBillingText = () => {
    return billingCycle === 'yearly' ? (
      <span className="text-green-400 font-medium">Save 20%</span>
    ) : null;
  };

  return (
    <section id="pricing" className="py-24 bg-[#050505] relative overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0">
        <div className="absolute top-1/4 right-1/4 w-96 h-96 bg-yellow-600/5 blur-3xl rounded-full animate-pulse" />
        <div className="absolute bottom-1/4 left-1/4 w-96 h-96 bg-orange-600/5 blur-3xl rounded-full animate-pulse" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 lg:px-8">
        {/* Section Header */}
        <div className="text-center mb-20">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-yellow-500/10 border border-yellow-500/20 mb-6">
            <Crown className="w-4 h-4 text-yellow-400" />
            <span className="text-sm font-semibold text-yellow-300">Simple Pricing</span>
          </div>
          
          <h2 className="text-5xl md:text-6xl font-black mb-6">
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-white to-gray-400">
              Choose Your
            </span>
            <br />
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-yellow-400 to-orange-400">
              Creative Plan
            </span>
          </h2>
          
          <p className="text-gray-400 text-xl max-w-3xl mx-auto leading-relaxed mb-8">
            Start free and scale as you grow. No hidden fees, cancel anytime.
          </p>

          {/* Billing Toggle */}
          <div className="inline-flex items-center bg-white/5 rounded-full p-1 border border-white/10">
            <button
              onClick={() => setBillingCycle('monthly')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === 'monthly'
                  ? 'bg-white text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Monthly
            </button>
            <button
              onClick={() => setBillingCycle('yearly')}
              className={`px-6 py-2 rounded-full font-medium transition-all duration-300 ${
                billingCycle === 'yearly'
                  ? 'bg-white text-black'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Yearly {getBillingText()}
            </button>
          </div>
        </div>

        {/* Pricing Cards */}
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-16">
          {plans.map((plan, index) => (
            <div
              key={index}
              className={`relative bg-white/5 backdrop-blur-xl rounded-3xl overflow-hidden border transition-all duration-300 hover:transform hover:scale-[1.02] ${
                plan.popular
                  ? 'border-yellow-500/50 shadow-2xl shadow-yellow-500/20'
                  : 'border-white/10 hover:border-white/20'
              }`}
            >
              {/* Popular Badge */}
              {plan.popular && (
                <div className="absolute top-0 left-1/2 transform -translate-x-1/2 -translate-y-1/2">
                  <div className="px-4 py-2 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full text-xs font-bold text-white flex items-center gap-1">
                    <Star className="w-3 h-3 fill-current" />
                    MOST POPULAR
                  </div>
                </div>
              )}

              {/* Gradient Border */}
              <div className={`absolute inset-0 bg-gradient-to-r ${plan.gradient} opacity-0 hover:opacity-10 transition-opacity duration-300`} />

              <div className="p-8">
                {/* Header */}
                <div className="text-center mb-8">
                  <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${plan.gradient} rounded-2xl flex items-center justify-center`}>
                    <plan.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className="text-2xl font-bold text-white mb-2">{plan.name}</h3>
                  <p className="text-gray-400 text-sm">{plan.description}</p>
                </div>

                {/* Price */}
                <div className="text-center mb-8">
                  <div className="text-5xl font-black text-white mb-2">
                    {getDisplayPrice(plan)}
                  </div>
                  {plan.price.monthly > 0 && (
                    <p className="text-gray-400 text-sm">
                      per {billingCycle === 'yearly' ? 'month (billed yearly)' : 'month'}
                    </p>
                  )}
                </div>

                {/* Features */}
                <div className="space-y-4 mb-8">
                  {plan.features.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3">
                      <Check className="w-5 h-5 text-green-400 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-300 text-sm">{feature}</span>
                    </div>
                  ))}
                  
                  {plan.notIncluded.map((feature, featureIndex) => (
                    <div key={featureIndex} className="flex items-start gap-3 opacity-50">
                      <X className="w-5 h-5 text-gray-600 mt-0.5 flex-shrink-0" />
                      <span className="text-gray-500 text-sm">{feature}</span>
                    </div>
                  ))}
                </div>

                {/* CTA Button */}
                <button
                  className={`w-full py-4 rounded-2xl font-bold text-lg transition-all duration-300 transform hover:scale-105 ${
                    plan.popular
                      ? 'bg-gradient-to-r from-yellow-500 to-orange-500 text-white shadow-lg shadow-yellow-500/25 hover:from-yellow-600 hover:to-orange-600'
                      : 'bg-white/10 text-white hover:bg-white/20 border border-white/20'
                  }`}
                >
                  {plan.cta}
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="text-center">
          <h3 className="text-2xl font-bold text-white mb-8">Frequently Asked Questions</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 max-w-4xl mx-auto">
            {[
              {
                q: "Can I cancel my subscription anytime?",
                a: "Yes, you can cancel your subscription at any time. No questions asked."
              },
              {
                q: "Do you offer refunds?",
                a: "We offer a 30-day money-back guarantee for all paid plans."
              },
              {
                q: "Can I change plans later?",
                a: "Absolutely! You can upgrade or downgrade your plan at any time."
              },
              {
                q: "Is my data secure?",
                a: "Yes, all data is encrypted and processed locally on your device."
              }
            ].map((faq, index) => (
              <div key={index} className="bg-white/5 backdrop-blur-sm rounded-xl p-6 border border-white/10 text-left">
                <h4 className="font-semibold text-white mb-2">{faq.q}</h4>
                <p className="text-gray-400 text-sm">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
