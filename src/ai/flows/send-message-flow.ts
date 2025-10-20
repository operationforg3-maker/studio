
'use server';

import { ai } from '@/ai/genkit';
import { z } from 'zod';

const sendMessageInputSchema = z.object({
  name: z.string().describe('The name of the person sending the message'),
  email: z.string().email().describe('The email of the person sending the message'),
  phone: z.string().optional().describe('The phone number of the person sending the message'),
  service: z.string().describe('The service the person is interested in'),
  preferredDate: z.string().describe('The preferred date for the consultation'),
  preferredTime: z.string().describe('The preferred time for the consultation'),
  message: z.string().describe('The message content'),
});

export type SendMessageInput = z.infer<typeof sendMessageInputSchema>;

const sendMessageOutputSchema = z.object({
  status: z.string(),
});

export type SendMessageOutput = z.infer<typeof sendMessageOutputSchema>;

export async function sendMessage(input: SendMessageInput): Promise<SendMessageOutput> {
  return sendMessageFlow(input);
}

const sendMessageFlow = ai.defineFlow(
  {
    name: 'sendMessageFlow',
    inputSchema: sendMessageInputSchema,
    outputSchema: sendMessageOutputSchema,
  },
  async (input) => {
    // In a real application, you would use a service to send an email here.
    // For this example, we will just log the message to the console.
    console.log('New message received:');
    console.log('Name:', input.name);
    console.log('Email:', input.email);
    console.log('Phone:', input.phone);
    console.log('Service:', input.service);
    console.log('Preferred Date:', input.preferredDate);
    console.log('Preferred Time:', input.preferredTime);
    console.log('Message:', input.message);
    
    // Here you would integrate with an email sending service like SendGrid, Nodemailer, etc.
    // For example:
    // await sendEmail({
    //   to: 'psycholog@aleksandra-gierczyk.pl',
    //   from: input.email,
    //   subject: `New message from ${input.name}`,
    //   text: `
    //     Name: ${input.name}
    //     Email: ${input.email}
    //     Phone: ${input.phone || 'Not provided'}
    //     Service: ${input.service}
    //     Preferred Date: ${input.preferredDate}
    //     Preferred Time: ${input.preferredTime}
    //
    //     Message:
    //     ${input.message}
    //   `
    // });
    
    return {
      status: 'Message received successfully. In a real app, this would be sent as an email.',
    };
  }
);
