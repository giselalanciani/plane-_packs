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
    const onMessageSignatureChange = jest.fn();
    const onSubmit = jest.fn();

    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[]}
        messageDraft=""
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={false}
        onMessageDraftChange={onMessageDraftChange}
        onMessageSignatureChange={onMessageSignatureChange}
        onSubmit={onSubmit}
      />
    );

    expect(
      screen.getByRole('heading', { name: /Dejá tu dedicatoria para este día especial/i })
    ).toBeTruthy();
    expect(screen.getByText(/Podés escribirle unas palabras y firmar como quieras/i)).toBeTruthy();
    expect(screen.getByText(/no hay dedicatorias aprobadas/i)).toBeTruthy();

    fireEvent.change(screen.getByLabelText(/Tu dedicatoria/i), {
      target: { value: 'Feliz noche' },
    });
    fireEvent.change(screen.getByLabelText(/Firma/i), {
      target: { value: 'Gise' },
    });
    fireEvent.click(screen.getByRole('button', { name: /Enviar dedicatoria/i }));

    expect(onMessageDraftChange).toHaveBeenCalledWith('Feliz noche');
    expect(onMessageSignatureChange).toHaveBeenCalledWith('Gise');
    expect(onSubmit).toHaveBeenCalled();
  });

  it('should display success message when isMessageSent is true', () => {
    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[]}
        messageDraft="Un mensaje"
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={true}
        onMessageDraftChange={jest.fn()}
        onMessageSignatureChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    );

    expect(screen.getByText(/Gracias por tu mensaje/i)).toBeTruthy();
  });

  it('should render approved messages from guests', () => {
    render(
      <MessageEditorialSection
        honoreeName="Fran"
        guestMessages={[
          {
            id: '1',
            nombre: 'Ana',
            mensaje: 'Feliz cumple Fran',
            aprobado: true,
          },
          {
            id: '2',
            nombre: 'Jose',
            mensaje: 'Mensaje pendiente',
            aprobado: false,
          },
        ]}
        messageDraft=""
        messageSignature=""
        isMessageSubmitting={false}
        isMessageSent={false}
        onMessageDraftChange={jest.fn()}
        onMessageSignatureChange={jest.fn()}
        onSubmit={jest.fn()}
      />
    );

    expect(screen.getByText('"Feliz cumple Fran"')).toBeTruthy();
    expect(screen.getByText(/Ana/i)).toBeTruthy();
    expect(screen.queryByText('"Mensaje pendiente"')).toBeNull();
  });
});