import type {
        IAuthenticateGeneric,
        Icon,
        ICredentialType,
        INodeProperties,
} from 'n8n-workflow';

export class AzureSubscriptionSubscriptionsApi implements ICredentialType {
        name = 'N8nDevAzureSubscriptionSubscriptionsApi';

        displayName = 'Azure Subscription Subscriptions API';

        icon: Icon = { light: 'file:../nodes/AzureSubscriptionSubscriptions/azure-subscription-subscriptions.png', dark: 'file:../nodes/AzureSubscriptionSubscriptions/azure-subscription-subscriptions.dark.png' };

        documentationUrl = '';

        properties: INodeProperties[] = [
          {
                        displayName: 'Base URL',
                        name: 'url',
                        type: 'string',
                        default: '',
                        required: true,
                        placeholder: 'https://api.example.com',
                        description: 'The base URL of your Azure Subscription Subscriptions API server',
                },
                {
                        displayName: 'API Key',
                        name: 'apiKey',
                        type: 'string',
                        typeOptions: { password: true },
                        default: '',
                        required: false,
                },
        
        ];

  authenticate: IAuthenticateGeneric = {
                type: 'generic',
                properties: {
                        headers: {
                                Authorization: '=Bearer {{$credentials.apiKey}}',
                        },
                },
        };


}
