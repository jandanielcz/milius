<?php

namespace App\Controller;

use App\DTO\CreateOrUpdateTaskDTO;
use App\Entity\Task;
use App\Repository\TaskRepository;
use Symfony\Bundle\FrameworkBundle\Controller\AbstractController;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpKernel\Attribute\MapRequestPayload;
use Symfony\Component\ObjectMapper\ObjectMapperInterface;
use Symfony\Component\Routing\Attribute\Route;

final class TaskController extends AbstractController
{

    public TaskRepository $taskRepository;

    #[Route('/tasks', name: 'app_task_list', methods: ['GET'])]
    public function index(TaskRepository $taskRepository): JsonResponse
    {
        $tasks = $taskRepository->findBy([], ['createdAt' => 'DESC']);

        return $this->json([
            'count' => count($tasks),
            'items' => $tasks,
        ]);
    }

    #[Route('/tasks', name: 'app_task_insert', methods: ['POST'])]
    public function insert(#[MapRequestPayload] CreateOrUpdateTaskDTO $newTaskDTO, TaskRepository $taskRepository, ObjectMapperInterface $objectMapper): JsonResponse
    {

        $task = $taskRepository->add(
            $objectMapper->map($newTaskDTO, new Task())
        );

        return $this->json($task);
    }

    #[Route('/tasks/{id:task}', name: 'app_task_update', methods: ['PUT'])]
    public function update(#[MapRequestPayload] CreateOrUpdateTaskDTO $updateTaskDTO, Task $task, TaskRepository $taskRepository, ObjectMapperInterface $objectMapper): JsonResponse
    {
        $updatedTask = $objectMapper->map($updateTaskDTO, $task);
        $taskRepository->update($updatedTask);

        return $this->json($updatedTask);
    }

    #[Route('/tasks/{id:task}', name: 'app_task_delete', methods: ['DELETE'])]
    public function delete(Task $task, TaskRepository $taskRepository): JsonResponse
    {
        $taskRepository->delete($task);

        return $this->json(null, 204);
    }
}
