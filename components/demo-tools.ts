import { tool, string, integer, boolean, enumOf, type ClientTool } from '@inferencesh/sdk';
import type { MutableRefObject } from 'react';

export interface Officer {
  name: string;
  title: string;
  address: string;
}

export interface BusinessFormState {
  entityType: string;
  businessName: string;
  dba: string;
  naicsCode: string;
  stateOfFormation: string;
  agentName: string;
  agentAddress: string;
  isSameAsAgent: boolean;
  officers: Officer[];
}

export const DEFAULT_FORM_STATE: BusinessFormState = {
  entityType: '',
  businessName: '',
  dba: '',
  naicsCode: '',
  stateOfFormation: '',
  agentName: '',
  agentAddress: '',
  isSameAsAgent: false,
  officers: [],
};

export interface BusinessFormActions {
  getState: () => BusinessFormState;
  setField: (field: string, value: string | boolean) => void;
  addOfficer: (officer: Officer) => void;
  removeOfficer: (index: number) => void;
  setSameAsAgent: (same: boolean) => void;
}

export const FORM_SYSTEM_PROMPT = `You are a registration assistant helping a user fill out a business registration form.
You can see the current state of the form and help the user set fields or add officers.
Be professional, concise, and helpful.`;

export function createFormTools(
  actionsRef: MutableRefObject<BusinessFormActions>,
): ClientTool[] {
  const actions = () => actionsRef.current;

  const getForm = tool('get_form')
    .displayName('Get Form')
    .describe('Returns full form state and calculated fees.')
    .handler(async () => JSON.stringify(actions().getState(), null, 2));

  const setField = tool('set_field')
    .displayName('Set Field')
    .describe('Sets a field on the form.')
    .param('field', enumOf([
      'entityType', 'businessName', 'dba', 'naicsCode',
      'stateOfFormation', 'agentName', 'agentAddress'
    ] as const, 'The field'))
    .param('value', string('The value'))
    .handler(async ({ field, value }) => {
      actions().setField(field as string, value as string);
      return JSON.stringify({ ok: true, field, value });
    });

  const addOfficer = tool('add_officer')
    .displayName('Add Officer')
    .describe('Adds an officer/director to the registration.')
    .param('name', string('Full legal name'))
    .param('title', string('Title (CEO, President, etc.)'))
    .param('address', string('Business address'))
    .handler(async ({ name, title, address }) => {
      actions().addOfficer({ name, title, address });
      return JSON.stringify({ ok: true });
    });

  const setSameAsAgent = tool('set_same_as_agent')
    .displayName('Set Same as Agent')
    .describe('Sets whether the business address is the same as the registered agent address.')
    .param('same', boolean('Whether it is the same'))
    .handler(async ({ same }) => {
      actions().setSameAsAgent(same as boolean);
      return JSON.stringify({ ok: true, same });
    });

  return [getForm, setField, addOfficer, setSameAsAgent];
}
