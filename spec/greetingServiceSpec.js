const { greetUser, greetLater } = require('../src/greetingService');

describe('greeting service', () => {
  let repository;

  beforeEach(() => {
    repository = jasmine.createSpyObj('userRepository', ['findById']);
  });

  describe('greetUser', () => {
    it('greets a user returned by the repository', async () => {
      repository.findById.and.resolveTo({ name: 'Ada' });

      await expectAsync(greetUser(42, repository)).toBeResolvedTo('Hello, Ada!');
      expect(repository.findById).toHaveBeenCalledOnceWith(42);
    });

    it('rejects when the user does not exist', async () => {
      repository.findById.and.resolveTo(null);

      await expectAsync(greetUser(99, repository)).toBeRejectedWithError('User not found');
      expect(repository.findById).toHaveBeenCalledWith(99);
    });

    it('propagates repository errors', () => {
      repository.findById.and.rejectWith(new Error('Database unavailable'));

      return expectAsync(greetUser(42, repository))
        .toBeRejectedWithError('Database unavailable');
    });
  });

  describe('greetLater', () => {
    it('calls back with a greeting', (done) => {
      greetLater('Grace', (message) => {
        expect(message).toBe('Hello, Grace!');
        done();
      });
    });

    describe('with a mock clock', () => {
      beforeEach(() => {
        jasmine.clock().install();
      });

      afterEach(() => {
        jasmine.clock().uninstall();
      });

      it('does not call back until the timer runs', () => {
        const callback = jasmine.createSpy('callback');

        greetLater('Grace', callback);
        expect(callback).not.toHaveBeenCalled();

        jasmine.clock().tick(1);
        expect(callback).toHaveBeenCalledOnceWith('Hello, Grace!');
      });
    });
  });

  it('can spy on an existing method', () => {
    const formatter = { format: (name) => `Hello, ${name}!` };
    spyOn(formatter, 'format').and.callThrough();

    expect(formatter.format('Ada')).toBe('Hello, Ada!');
    expect(formatter.format).toHaveBeenCalledWith('Ada');
  });
});
