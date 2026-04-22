import { fireEvent, render, screen } from '@testing-library/react';

import { MessageEditorialSection } from './message-editorial-section';

class IntersectionObserverMock {
  disconnect() {
    return undefined;
  }

  observe() {
    return undefined;
  }

  unobserve() {
    return undefined;
  }
}

Object.defineProperty(window, 'IntersectionObserver', {
  writable: true,
  value: IntersectionObserverMock,
});

describe('MessageEditorialSection', () => {
  it('should render title and submit a new dedication', () => {
    const onMessageDraftChange = jest.fn();
    const onSubmit = jest.fn();

    render(
      <MessageEditorialSection
        honoreeName="Fran"
        messageDraft=""
        isMessageSent={false}
        onMessageDraftChange={onMessageDraftChange}
        onSubmit={onSubmit}
      />
    );

    expect(
      screen.getByRole('heading', { name: /Mensajes para Fran/i })
    ).toBeTruthy();
    expect(screen.getByText(/Mamá/i)).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/Tu dedicatoria/i), {
      target: { value: 'Feliz noche' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Dejar un mensaje/i }));

    expect(onMessageDraftChange).toHaveBeenCalledWith('Feliz noche');
    expect(onSubmit).toHaveBeenCalled();
  });

  it('should display success message when isMessageSent is true', () => {
    render(
      <MessageEditorialSection
        honoreeName="Fran"
        messageDraft="Un mensaje"
        isMessageSent={true}
        onMessageDraftChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    );

    expect(screen.getByText(/Mensaje enviado/i)).toBeTruthy();
  });
});