import { NodeConnectionTypes, type INodeType, type INodeTypeDescription } from 'n8n-workflow';


export class AzureSubscriptionSubscriptions implements INodeType {
        description: INodeTypeDescription = {
                displayName: 'Azure Subscription Subscriptions',
                name: 'N8nDevAzureSubscriptionSubscriptions',
                icon: { light: 'file:./azure-subscription-subscriptions.png', dark: 'file:./azure-subscription-subscriptions.dark.png' },
                group: ['input'],
                version: 1,
                subtitle: '={{\$parameter["operation"] + ": " + \$parameter["resource"]}}',
                description: 'Subscription client enables programmatic Azure subscription management.',
                defaults: { name: 'Azure Subscription Subscriptions' },
                usableAsTool: true,
                inputs: [NodeConnectionTypes.Main],
                outputs: [NodeConnectionTypes.Main],
                credentials: [
                        {
                                name: 'N8nDevAzureSubscriptionSubscriptionsApi',
                                required: true,
                        },
                ],
                requestDefaults: {
                        baseURL: '={{\$credentials.url}}',
                        headers: {
                                Accept: 'application/json',
                                'Content-Type': 'application/json',
                        },
                },
                properties: [
		{
			"displayName": "Resource",
			"name": "resource",
			"type": "options",
			"noDataExpression": true,
			"options": [],
			"default": ""
		},
		
                ],
        };
}
